import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '@tumoto/types';
import { MapPin, Circle, User, Navigation } from 'lucide-react-native';

export default function MapScreen() {
    return (
        <View style={styles.container}>
            {/* Map Placeholder */}
            <View style={styles.mapPlaceholder}>
                <MapPin color={theme.colors.primary} size={64} />
                <Text style={styles.mapLabel}>Mapa de Solicitudes</Text>
                <Text style={styles.mapSublabel}>react-native-maps será integrado aquí</Text>
            </View>

            {/* Status Toggle */}
            <View style={styles.statusBar}>
                <View style={styles.statusIndicator}>
                    <Circle color={theme.colors.success} fill={theme.colors.success} size={10} />
                    <Text style={styles.statusText}>Conectado</Text>
                </View>
                <TouchableOpacity style={styles.statusToggle}>
                    <Text style={styles.statusToggleText}>Desconectar</Text>
                </TouchableOpacity>
            </View>

            {/* Nearby Requests */}
            <View style={styles.requestsContainer}>
                <Text style={styles.requestsTitle}>Solicitudes cercanas</Text>

                {[1, 2, 3].map((i) => (
                    <TouchableOpacity key={i} style={styles.requestCard}>
                        <View style={styles.requestHeader}>
                            <View style={styles.passengerAvatar}>
                                <User color={theme.colors.textSecondary} size={20} />
                            </View>
                            <View style={styles.requestInfo}>
                                <Text style={styles.requestAddress}>Av. Arequipa → Miraflores</Text>
                                <View style={styles.distanceRow}>
                                    <Navigation color={theme.colors.textSecondary} size={12} />
                                    <Text style={styles.requestDistance}>{i * 0.5} km de ti</Text>
                                </View>
                            </View>
                            <View style={styles.requestPrice}>
                                <Text style={styles.priceAmount}>S/ {4 + i}.00</Text>
                                <Text style={styles.priceLabel}>Oferta</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    mapPlaceholder: {
        flex: 1,
        backgroundColor: theme.colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mapLabel: {
        fontSize: 20,
        fontWeight: 'bold',
        color: theme.colors.textPrimary,
        marginTop: theme.spacing.md,
    },
    mapSublabel: {
        fontSize: 14,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
    },
    statusBar: {
        position: 'absolute',
        top: 60,
        left: theme.spacing.md,
        right: theme.spacing.md,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    statusIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    statusText: {
        color: theme.colors.textPrimary,
        fontWeight: '500',
    },
    statusToggle: {
        backgroundColor: theme.colors.surfaceLight,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        borderRadius: theme.borderRadius.sm,
    },
    statusToggleText: {
        color: theme.colors.textSecondary,
        fontSize: 14,
    },
    requestsContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: theme.colors.surface,
        borderTopLeftRadius: theme.borderRadius.xl,
        borderTopRightRadius: theme.borderRadius.xl,
        padding: theme.spacing.md,
        maxHeight: '50%',
    },
    requestsTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.md,
    },
    requestCard: {
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.sm,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    requestHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    passengerAvatar: {
        width: 44,
        height: 44,
        backgroundColor: theme.colors.surfaceLight,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    requestInfo: {
        flex: 1,
        marginLeft: theme.spacing.md,
    },
    requestAddress: {
        color: theme.colors.textPrimary,
        fontWeight: '500',
        fontSize: 14,
    },
    distanceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 2,
    },
    requestDistance: {
        color: theme.colors.textSecondary,
        fontSize: 12,
    },
    requestPrice: {
        alignItems: 'flex-end',
    },
    priceAmount: {
        color: theme.colors.primary,
        fontSize: 18,
        fontWeight: 'bold',
    },
    priceLabel: {
        color: theme.colors.textSecondary,
        fontSize: 11,
    },
});
