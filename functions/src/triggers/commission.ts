/**
 * Commission Triggers
 * Handles daily commission generation and notifications
 */

import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();
const messaging = admin.messaging();

/**
 * Calculate commission based on trip price
 * Each S/2 range adds S/0.20 commission
 */
const calculateCommission = (tripPrice: number): number => {
    if (tripPrice < 2) return 0;
    const rangeIndex = Math.floor((tripPrice - 2) / 2) + 1;
    return Math.max(rangeIndex * 0.20, 0.20);
};

/**
 * Scheduled function - Generate daily commission summaries
 * Runs at 11:59 PM Lima time
 */
export const generateDailyCommissions = functions.pubsub
    .schedule('59 23 * * *')
    .timeZone('America/Lima')
    .onRun(async () => {
        const today = new Date().toISOString().split('T')[0];
        const startOfDay = new Date(today + 'T00:00:00-05:00');
        const endOfDay = new Date(today + 'T23:59:59-05:00');

        // Get all completed trips for today
        const tripsSnapshot = await db.collection('completedTrips')
            .where('completedAt', '>=', admin.firestore.Timestamp.fromDate(startOfDay))
            .where('completedAt', '<=', admin.firestore.Timestamp.fromDate(endOfDay))
            .get();

        // Group trips by driver
        const tripsByDriver: Record<string, admin.firestore.DocumentData[]> = {};

        tripsSnapshot.forEach((doc) => {
            const trip = doc.data();
            const driverId = trip.driverId;
            if (!tripsByDriver[driverId]) {
                tripsByDriver[driverId] = [];
            }
            tripsByDriver[driverId].push({ id: doc.id, ...trip });
        });

        // Generate commission summary for each driver
        for (const [driverId, trips] of Object.entries(tripsByDriver)) {
            // Sort trips by completion time
            trips.sort((a, b) => a.completedAt.seconds - b.completedAt.seconds);

            const tripCommissions = trips.map((trip, index) => {
                const tripNumber = index + 1;
                const shouldCharge = tripNumber % 2 === 0; // Even trips pay commission
                const commission = shouldCharge ? calculateCommission(trip.finalPrice) : 0;

                return {
                    tripId: trip.id,
                    tripNumber,
                    price: trip.finalPrice,
                    commission,
                };
            });

            const totalCommission = tripCommissions.reduce((sum, t) => sum + t.commission, 0);
            const chargeableTrips = tripCommissions.filter(t => t.commission > 0).length;

            // Save summary
            await db.collection('dailyCommissions').add({
                driverId,
                date: today,
                totalTrips: trips.length,
                chargeableTrips,
                trips: tripCommissions,
                totalCommission,
                isPaid: false,
                createdAt: admin.firestore.FieldValue.serverTimestamp(),
            });

            // Update driver's pending commission
            if (totalCommission > 0) {
                await db.collection('drivers').doc(driverId).update({
                    pendingCommission: admin.firestore.FieldValue.increment(totalCommission),
                });

                // Send notification
                const driver = await db.collection('drivers').doc(driverId).get();
                const driverData = driver.data();

                if (driverData?.fcmToken) {
                    await messaging.send({
                        token: driverData.fcmToken,
                        notification: {
                            title: 'Resumen del día',
                            body: `Tienes S/ ${totalCommission.toFixed(2)} pendiente de pago.`,
                        },
                        data: {
                            type: 'daily_commission',
                            amount: totalCommission.toString(),
                        },
                    });
                }
            }

            functions.logger.info(`Generated commission for driver ${driverId}: S/ ${totalCommission}`);
        }

        return null;
    });

/**
 * Check if driver can operate (no pending commissions from previous day)
 */
export const checkDriverCanOperate = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }

    const driverId = context.auth.uid;
    const driver = await db.collection('drivers').doc(driverId).get();
    const driverData = driver.data();

    if (!driverData) {
        throw new functions.https.HttpsError('not-found', 'Driver not found');
    }

    // Check if enabled by admin
    if (!driverData.isEnabled) {
        return {
            canOperate: false,
            reason: 'Tu cuenta está deshabilitada. Contacta al soporte.',
        };
    }

    // Check if verified
    if (!driverData.isVerified) {
        return {
            canOperate: false,
            reason: 'Tu cuenta aún no ha sido verificada.',
        };
    }

    // Check pending commission
    if (driverData.pendingCommission > 0) {
        return {
            canOperate: false,
            reason: `Tienes S/ ${driverData.pendingCommission.toFixed(2)} pendiente de pago.`,
            pendingAmount: driverData.pendingCommission,
        };
    }

    return { canOperate: true };
});
