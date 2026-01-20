import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { theme } from '@tumoto/types';
import { formatCurrency } from '@tumoto/utils';

interface Trip {
    id: string;
    origin: string;
    destination: string;
    price: number;
    date: string;
    rating?: number;
}

const mockTrips: Trip[] = [
    { id: '1', origin: 'Av. Arequipa 1234', destination: 'Miraflores Centro', price: 5.00, date: 'Hoy, 14:30', rating: 5 },
    { id: '2', origin: 'San Isidro', destination: 'Lince', price: 6.50, date: 'Hoy, 12:15', rating: 4 },
    { id: '3', origin: 'Jesús María', destination: 'Breña', price: 4.00, date: 'Hoy, 10:00', rating: 5 },
    { id: '4', origin: 'Pueblo Libre', destination: 'San Miguel', price: 7.00, date: 'Ayer, 18:45', rating: 5 },
    { id: '5', origin: 'Magdalena', destination: 'La Molina', price: 12.00, date: 'Ayer, 16:20' },
];

export default function HistoryScreen() {
    const renderTrip = ({ item }: { item: Trip }) => (
        <TouchableOpacity style={styles.tripCard}>
            <View style={styles.tripLeft}>
                <View style={styles.routeIndicator}>
                    <View style={styles.originDot} />
                    <View style={styles.routeLine} />
                    <View style={styles.destDot} />
                </View>
                <View style={styles.tripInfo}>
                    <Text style={styles.tripOrigin}>{item.origin}</Text>
                    <Text style={styles.tripDest}>{item.destination}</Text>
                </View>
            </View>
            <View style={styles.tripRight}>
                <Text style={styles.tripPrice}>{formatCurrency(item.price)}</Text>
                <Text style={styles.tripDate}>{item.date}</Text>
                {item.rating && (
                    <Text style={styles.tripRating}>{'⭐'.repeat(item.rating)}</Text>
                )}
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            {/* Filter Tabs */}
            <View style={styles.filterTabs}>
                {['Hoy', 'Esta Semana', 'Este Mes'].map((filter, index) => (
                    <TouchableOpacity
                        key={filter}
                        style={[styles.filterTab, index === 0 && styles.filterTabActive]}
                    >
                        <Text style={[styles.filterTabText, index === 0 && styles.filterTabTextActive]}>
                            {filter}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Trips List */}
            <FlatList
                data={mockTrips}
                renderItem={renderTrip}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    filterTabs: {
        flexDirection: 'row',
        padding: theme.spacing.md,
        gap: theme.spacing.sm,
    },
    filterTab: {
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        borderRadius: theme.borderRadius.sm,
        backgroundColor: theme.colors.surface,
    },
    filterTabActive: {
        backgroundColor: theme.colors.primary,
    },
    filterTabText: {
        color: theme.colors.textSecondary,
        fontSize: 14,
    },
    filterTabTextActive: {
        color: theme.colors.background,
        fontWeight: 'bold',
    },
    listContent: {
        padding: theme.spacing.md,
        paddingTop: 0,
    },
    tripCard: {
        flexDirection: 'row',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.sm,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    tripLeft: {
        flex: 1,
        flexDirection: 'row',
    },
    routeIndicator: {
        width: 20,
        alignItems: 'center',
        marginRight: theme.spacing.sm,
    },
    originDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: theme.colors.primary,
    },
    routeLine: {
        width: 2,
        flex: 1,
        backgroundColor: theme.colors.border,
        marginVertical: 2,
    },
    destDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: theme.colors.error,
    },
    tripInfo: {
        flex: 1,
        justifyContent: 'space-between',
    },
    tripOrigin: {
        color: theme.colors.textPrimary,
        fontSize: 14,
        fontWeight: '500',
    },
    tripDest: {
        color: theme.colors.textSecondary,
        fontSize: 13,
    },
    tripRight: {
        alignItems: 'flex-end',
        justifyContent: 'center',
    },
    tripPrice: {
        color: theme.colors.primary,
        fontSize: 16,
        fontWeight: 'bold',
    },
    tripDate: {
        color: theme.colors.textMuted,
        fontSize: 11,
        marginTop: 4,
    },
    tripRating: {
        fontSize: 10,
        marginTop: 2,
    },
});
