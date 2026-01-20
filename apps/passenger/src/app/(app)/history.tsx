import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { theme } from '@tumoto/types';
import { formatCurrency } from '@tumoto/utils';

interface Trip {
    id: string;
    origin: string;
    destination: string;
    price: number;
    date: string;
    driverName: string;
}

const mockTrips: Trip[] = [
    { id: '1', origin: 'Mi ubicación', destination: 'La Cachina', price: 5.00, date: 'Hoy, 14:30', driverName: 'Carlos M.' },
    { id: '2', origin: 'Miraflores', destination: 'San Isidro', price: 6.50, date: 'Ayer, 18:15', driverName: 'Luis G.' },
    { id: '3', origin: 'Jesús María', destination: 'Lince', price: 4.00, date: '15 Ene, 10:00', driverName: 'Pedro R.' },
];

export default function HistoryScreen() {
    const renderTrip = ({ item }: { item: Trip }) => (
        <TouchableOpacity style={styles.tripCard}>
            <View style={styles.tripHeader}>
                <Text style={styles.tripDate}>{item.date}</Text>
                <Text style={styles.tripPrice}>{formatCurrency(item.price)}</Text>
            </View>
            <View style={styles.tripRoute}>
                <View style={styles.routeRow}>
                    <View style={[styles.routeDot, styles.originDot]} />
                    <Text style={styles.routeText}>{item.origin}</Text>
                </View>
                <View style={styles.routeLine} />
                <View style={styles.routeRow}>
                    <View style={[styles.routeDot, styles.destDot]} />
                    <Text style={styles.routeText}>{item.destination}</Text>
                </View>
            </View>
            <View style={styles.tripFooter}>
                <Text style={styles.driverName}>🏍️ {item.driverName}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={mockTrips}
                renderItem={renderTrip}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyIcon}>🏍️</Text>
                        <Text style={styles.emptyText}>Aún no tienes viajes</Text>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    listContent: {
        padding: theme.spacing.md,
    },
    tripCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.sm,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    tripHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.sm,
    },
    tripDate: {
        color: theme.colors.textSecondary,
        fontSize: 12,
    },
    tripPrice: {
        color: theme.colors.primary,
        fontSize: 16,
        fontWeight: 'bold',
    },
    tripRoute: {
        paddingVertical: theme.spacing.sm,
    },
    routeRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    routeDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: theme.spacing.sm,
    },
    originDot: {
        backgroundColor: theme.colors.primary,
    },
    destDot: {
        backgroundColor: theme.colors.error,
    },
    routeLine: {
        width: 2,
        height: 16,
        backgroundColor: theme.colors.border,
        marginLeft: 4,
        marginVertical: 2,
    },
    routeText: {
        color: theme.colors.textPrimary,
        fontSize: 14,
    },
    tripFooter: {
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        paddingTop: theme.spacing.sm,
        marginTop: theme.spacing.sm,
    },
    driverName: {
        color: theme.colors.textSecondary,
        fontSize: 13,
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: theme.spacing.xxl,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: theme.spacing.md,
    },
    emptyText: {
        color: theme.colors.textSecondary,
        fontSize: 16,
    },
});
