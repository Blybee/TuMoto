import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '@tumoto/types';
import { MapPin, Home, Briefcase, Star, Clock } from 'lucide-react-native';

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            {/* Map Placeholder */}
            <View style={styles.mapPlaceholder}>
                <MapPin color={theme.colors.primary} size={64} />
                <Text style={styles.mapLabel}>Tu ubicación</Text>
            </View>

            {/* Booking Panel */}
            <View style={styles.bookingPanel}>
                <Text style={styles.bookingTitle}>¿A dónde vas?</Text>

                {/* Destination Input */}
                <TouchableOpacity style={styles.destinationInput}>
                    <MapPin color={theme.colors.textMuted} size={20} />
                    <Text style={styles.destinationPlaceholder}>Ingresa tu destino</Text>
                </TouchableOpacity>

                {/* Quick Destinations */}
                <View style={styles.quickDestinations}>
                    <TouchableOpacity style={styles.quickItem}>
                        <View style={styles.quickIcon}>
                            <Home color={theme.colors.textSecondary} size={20} />
                        </View>
                        <Text style={styles.quickLabel}>Casa</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.quickItem}>
                        <View style={styles.quickIcon}>
                            <Briefcase color={theme.colors.textSecondary} size={20} />
                        </View>
                        <Text style={styles.quickLabel}>Trabajo</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.quickItem}>
                        <View style={styles.quickIcon}>
                            <Star color={theme.colors.textSecondary} size={20} />
                        </View>
                        <Text style={styles.quickLabel}>Favoritos</Text>
                    </TouchableOpacity>
                </View>

                {/* Recent Destinations */}
                <View style={styles.recentSection}>
                    <Text style={styles.recentTitle}>Destinos recientes</Text>
                    {['La Cachina, Cercado de Lima', 'Miraflores Centro', 'Jockey Plaza'].map((dest, i) => (
                        <TouchableOpacity key={i} style={styles.recentItem}>
                            <Clock color={theme.colors.textMuted} size={16} />
                            <Text style={styles.recentText}>{dest}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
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
        fontSize: 18,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.md,
    },
    bookingPanel: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: theme.colors.surface,
        borderTopLeftRadius: theme.borderRadius.xl,
        borderTopRightRadius: theme.borderRadius.xl,
        padding: theme.spacing.lg,
    },
    bookingTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.md,
    },
    destinationInput: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
        gap: 8,
    },
    destinationPlaceholder: {
        color: theme.colors.textMuted,
        fontSize: 16,
    },
    quickDestinations: {
        flexDirection: 'row',
        marginTop: theme.spacing.md,
        gap: theme.spacing.md,
    },
    quickItem: {
        alignItems: 'center',
        flex: 1,
        backgroundColor: theme.colors.background,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    quickIcon: {
        width: 40,
        height: 40,
        backgroundColor: theme.colors.surfaceLight,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: theme.spacing.xs,
    },
    quickLabel: {
        color: theme.colors.textSecondary,
        fontSize: 12,
    },
    recentSection: {
        marginTop: theme.spacing.lg,
    },
    recentTitle: {
        fontSize: 14,
        fontWeight: '500',
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.sm,
    },
    recentItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: theme.spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        gap: 8,
    },
    recentText: {
        color: theme.colors.textPrimary,
        fontSize: 14,
    },
});
