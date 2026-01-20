import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { theme } from '@tumoto/types';

export default function ProfileScreen() {
    const driver = {
        name: 'Juan Pérez',
        phone: '+51 987 654 321',
        plate: 'ABC-123',
        vehicleModel: 'Honda Wave 110',
        vehicleColor: 'Rojo',
        rating: 4.8,
        totalTrips: 234,
        isVerified: true,
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Profile Header */}
            <View style={styles.profileHeader}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>👤</Text>
                </View>
                <Text style={styles.name}>{driver.name}</Text>
                <Text style={styles.plate}>{driver.plate}</Text>
                <View style={styles.ratingContainer}>
                    <Text style={styles.ratingStar}>⭐</Text>
                    <Text style={styles.ratingValue}>{driver.rating}</Text>
                    <Text style={styles.ratingTrips}>• {driver.totalTrips} viajes</Text>
                </View>
                {driver.isVerified && (
                    <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedText}>✓ Verificado</Text>
                    </View>
                )}
            </View>

            {/* Info Sections */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Información Personal</Text>
                <View style={styles.infoCard}>
                    <InfoRow icon="📞" label="Teléfono" value={driver.phone} />
                    <InfoRow icon="🏍️" label="Vehículo" value={driver.vehicleModel} />
                    <InfoRow icon="🎨" label="Color" value={driver.vehicleColor} />
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Documentos</Text>
                <View style={styles.infoCard}>
                    <InfoRow icon="🪪" label="Licencia" value="Vigente" status="success" />
                    <InfoRow icon="📋" label="SOAT" value="Vigente hasta Mar 2026" status="success" />
                    <InfoRow icon="🆔" label="DNI" value="Verificado" status="success" />
                </View>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
                <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionIcon}>📝</Text>
                    <Text style={styles.actionText}>Editar Perfil</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionIcon}>📄</Text>
                    <Text style={styles.actionText}>Actualizar Documentos</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionIcon}>❓</Text>
                    <Text style={styles.actionText}>Ayuda</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, styles.logoutButton]}>
                    <Text style={styles.actionIcon}>🚪</Text>
                    <Text style={styles.logoutText}>Cerrar Sesión</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

function InfoRow({ icon, label, value, status }: { icon: string; label: string; value: string; status?: 'success' | 'warning' | 'error' }) {
    return (
        <View style={infoRowStyles.row}>
            <Text style={infoRowStyles.icon}>{icon}</Text>
            <Text style={infoRowStyles.label}>{label}</Text>
            <Text style={[
                infoRowStyles.value,
                status === 'success' && infoRowStyles.success,
                status === 'warning' && infoRowStyles.warning,
                status === 'error' && infoRowStyles.error,
            ]}>
                {value}
            </Text>
        </View>
    );
}

const infoRowStyles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: theme.spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    icon: {
        fontSize: 18,
        marginRight: theme.spacing.sm,
    },
    label: {
        color: theme.colors.textSecondary,
        fontSize: 14,
        flex: 1,
    },
    value: {
        color: theme.colors.textPrimary,
        fontSize: 14,
    },
    success: {
        color: theme.colors.success,
    },
    warning: {
        color: theme.colors.warning,
    },
    error: {
        color: theme.colors.error,
    },
});

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        padding: theme.spacing.md,
    },
    profileHeader: {
        alignItems: 'center',
        paddingVertical: theme.spacing.lg,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: theme.colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: theme.colors.primary,
    },
    avatarText: {
        fontSize: 48,
    },
    name: {
        color: theme.colors.textPrimary,
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: theme.spacing.md,
    },
    plate: {
        color: theme.colors.primary,
        fontSize: 16,
        fontWeight: '600',
        marginTop: theme.spacing.xs,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: theme.spacing.sm,
    },
    ratingStar: {
        fontSize: 16,
    },
    ratingValue: {
        color: theme.colors.textPrimary,
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 4,
    },
    ratingTrips: {
        color: theme.colors.textSecondary,
        fontSize: 14,
        marginLeft: 8,
    },
    verifiedBadge: {
        backgroundColor: `${theme.colors.success}20`,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
        borderRadius: theme.borderRadius.full,
        marginTop: theme.spacing.md,
    },
    verifiedText: {
        color: theme.colors.success,
        fontSize: 14,
        fontWeight: '500',
    },
    section: {
        marginBottom: theme.spacing.lg,
    },
    sectionTitle: {
        color: theme.colors.textSecondary,
        fontSize: 14,
        fontWeight: '500',
        marginBottom: theme.spacing.sm,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    infoCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    actions: {
        marginTop: theme.spacing.md,
    },
    actionButton: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.sm,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    actionIcon: {
        fontSize: 20,
        marginRight: theme.spacing.md,
    },
    actionText: {
        color: theme.colors.textPrimary,
        fontSize: 16,
    },
    logoutButton: {
        borderColor: theme.colors.error,
    },
    logoutText: {
        color: theme.colors.error,
        fontSize: 16,
    },
});
