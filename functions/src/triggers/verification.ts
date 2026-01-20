/**
 * Verification Triggers
 * Handles driver verification status changes
 */

import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

const db = admin.firestore();
const messaging = admin.messaging();

/**
 * Triggered when a driver's verification status is updated
 * Sends push notification on approval
 */
export const onVerificationUpdate = functions.firestore
    .document('verifications/{driverId}')
    .onUpdate(async (change, context) => {
        const before = change.before.data();
        const after = change.after.data();
        const driverId = context.params.driverId;

        // Check if status changed to approved
        if (before.overallStatus !== 'approved' && after.overallStatus === 'approved') {
            // Update driver document
            await db.collection('drivers').doc(driverId).update({
                isVerified: true,
                verificationStatus: 'approved',
            });

            // Send notification
            const driver = await db.collection('drivers').doc(driverId).get();
            const driverData = driver.data();

            if (driverData?.fcmToken) {
                await messaging.send({
                    token: driverData.fcmToken,
                    notification: {
                        title: '¡Felicidades!',
                        body: 'Tu cuenta ha sido verificada. Ya puedes recibir viajes.',
                    },
                    data: {
                        type: 'verification_approved',
                    },
                });
            }

            functions.logger.info(`Driver ${driverId} verified successfully`);
        }

        // Check if status changed to rejected
        if (before.overallStatus !== 'rejected' && after.overallStatus === 'rejected') {
            await db.collection('drivers').doc(driverId).update({
                isVerified: false,
                verificationStatus: 'rejected',
            });

            const driver = await db.collection('drivers').doc(driverId).get();
            const driverData = driver.data();

            if (driverData?.fcmToken) {
                await messaging.send({
                    token: driverData.fcmToken,
                    notification: {
                        title: 'Verificación rechazada',
                        body: `Razón: ${after.rejectionReason || 'Documentos no válidos'}`,
                    },
                    data: {
                        type: 'verification_rejected',
                    },
                });
            }

            functions.logger.info(`Driver ${driverId} verification rejected`);
        }

        return null;
    });
