import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { theme } from '@tumoto/types';
import { formatCurrency } from '@tumoto/utils';
import { Lightbulb, Check, X } from 'lucide-react-native';

export default function EarningsScreen() {
    const todayStats = {
        totalEarnings: 85.50,
        trips: 12,
        commission: 2.40,
        netEarnings: 83.10,
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Today's Summary Card */}
            <View style={styles.summaryCard}>
                <Text style={styles.summaryLabel}>Ganancias de hoy</Text>
                <Text style={styles.summaryAmount}>{formatCurrency(todayStats.totalEarnings)}</Text>
                <View style={styles.summaryStats}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{todayStats.trips}</Text>
                        <Text style={styles.statLabel}>Viajes</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={[styles.statValue, styles.commissionValue]}>-{formatCurrency(todayStats.commission)}</Text>
                        <Text style={styles.statLabel}>Comisión</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={[styles.statValue, styles.netValue]}>{formatCurrency(todayStats.netEarnings)}</Text>
                        <Text style={styles.statLabel}>Neto</Text>
                    </View>
                </View>
            </View>

            {/* Commission Info */}
            <View style={styles.commissionCard}>
                <View style={styles.commissionHeader}>
                    <Lightbulb color={theme.colors.warning} size={20} />
                    <Text style={styles.commissionTitle}>Sistema de Comisiones</Text>
                </View>
                <Text style={styles.commissionText}>
                    Solo pagas comisión en viajes pares (2, 4, 6...). Los viajes impares son 100% tuyos.
                </Text>
                <View style={styles.commissionExample}>
                    <View style={styles.exampleItem}>
                        <View style={styles.exampleRow}>
                            <Check color={theme.colors.success} size={14} />
                            <Text style={styles.exampleTrip}>Viaje 1</Text>
                        </View>
                        <Text style={styles.exampleFree}>Sin comisión</Text>
                    </View>
                    <View style={styles.exampleItem}>
                        <View style={styles.exampleRow}>
                            <X color={theme.colors.warning} size={14} />
                            <Text style={styles.exampleTrip}>Viaje 2</Text>
                        </View>
                        <Text style={styles.exampleCharge}>S/ 0.40</Text>
                    </View>
                    <View style={styles.exampleItem}>
                        <View style={styles.exampleRow}>
                            <Check color={theme.colors.success} size={14} />
                            <Text style={styles.exampleTrip}>Viaje 3</Text>
                        </View>
                        <Text style={styles.exampleFree}>Sin comisión</Text>
                    </View>
                </View>
            </View>

            {/* Weekly Chart Placeholder */}
            <View style={styles.chartCard}>
                <Text style={styles.chartTitle}>Esta semana</Text>
                <View style={styles.chartPlaceholder}>
                    <View style={styles.chartBars}>
                        {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((day, i) => (
                            <View key={day} style={styles.chartBar}>
                                <View style={[styles.barFill, { height: `${30 + Math.random() * 60}%` }]} />
                                <Text style={styles.barLabel}>{day}</Text>
                            </View>
                        ))}
                    </View>
                </View>
                <Text style={styles.chartTotal}>Total semanal: S/ 485.00</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        padding: theme.spacing.md,
    },
    summaryCard: {
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.xl,
        padding: theme.spacing.lg,
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    summaryLabel: {
        color: theme.colors.background,
        fontSize: 14,
        opacity: 0.8,
    },
    summaryAmount: {
        color: theme.colors.background,
        fontSize: 48,
        fontWeight: 'bold',
        marginVertical: theme.spacing.sm,
    },
    summaryStats: {
        flexDirection: 'row',
        marginTop: theme.spacing.md,
        backgroundColor: 'rgba(0,0,0,0.15)',
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statDivider: {
        width: 1,
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
    statValue: {
        color: theme.colors.background,
        fontSize: 18,
        fontWeight: 'bold',
    },
    commissionValue: {
        color: '#FFD700',
    },
    netValue: {
        color: '#FFFFFF',
    },
    statLabel: {
        color: theme.colors.background,
        fontSize: 12,
        opacity: 0.8,
        marginTop: 2,
    },
    commissionCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    commissionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: theme.spacing.sm,
    },
    commissionTitle: {
        color: theme.colors.textPrimary,
        fontSize: 16,
        fontWeight: 'bold',
    },
    commissionText: {
        color: theme.colors.textSecondary,
        fontSize: 13,
        lineHeight: 18,
        marginBottom: theme.spacing.md,
    },
    commissionExample: {
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius.sm,
        padding: theme.spacing.sm,
    },
    exampleItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: theme.spacing.xs,
    },
    exampleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    exampleTrip: {
        color: theme.colors.textPrimary,
        fontSize: 13,
    },
    exampleFree: {
        color: theme.colors.success,
        fontSize: 13,
        fontWeight: '500',
    },
    exampleCharge: {
        color: theme.colors.warning,
        fontSize: 13,
        fontWeight: '500',
    },
    chartCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    chartTitle: {
        color: theme.colors.textPrimary,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: theme.spacing.md,
    },
    chartPlaceholder: {
        height: 150,
    },
    chartBars: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    chartBar: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 4,
    },
    barFill: {
        width: '100%',
        backgroundColor: theme.colors.primary,
        borderRadius: 4,
        minHeight: 10,
    },
    barLabel: {
        color: theme.colors.textSecondary,
        fontSize: 11,
        marginTop: theme.spacing.xs,
    },
    chartTotal: {
        color: theme.colors.textPrimary,
        fontSize: 14,
        fontWeight: '500',
        textAlign: 'center',
        marginTop: theme.spacing.md,
    },
});
