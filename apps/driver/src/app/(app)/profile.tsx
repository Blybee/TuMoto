import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { theme } from '@tumoto/types';
import { User, Phone, Bike, Palette, FileText, ShieldCheck, CreditCard, Pencil, FileUp, HelpCircle, LogOut, CheckCircle } from 'lucide-react-native';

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
                    <User color={theme.colors.primary} size={48} />
                </View>
                <Text style={styles.name}>{driver.name}</Text>
                <Text style={styles.plate}>{driver.plate}</Text>
                <View style={styles.ratingContainer}>
                    <Text style={styles.ratingValue}>{driver.rating}</Text>
                    <Text style={styles.ratingTrips}> · {driver.totalTrips} viajes</Text>
                </View>
                {driver.isVerified && (
                    <View style={styles.verifiedBadge}>
                        <CheckCircle color={theme.colors.success} size={14} />
                        <Text style={styles.verifiedText}>Verificado</Text>
                    </View>
                )}
            </View>

            {/* Info Sections */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Información Personal</Text>
                <View style={styles.infoCard}>
                    <InfoRow icon={Phone} label="Teléfono" value={driver.phone} />
                    <InfoRow icon={Bike} label="Vehículo" value={driver.vehicleModel} />
                    <InfoRow icon={Palette} label="Color" value={driver.vehicleColor} />
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Documentos</Text>
                <View style={styles.infoCard}>
                    <InfoRow icon={FileText} label="Licencia" value="Vigente" status="success" />
                    <InfoRow icon={ShieldCheck} label="SOAT" value="Vigente hasta Mar 2026" status="success" />
                    <InfoRow icon={CreditCard} label="DNI" value="Verificado" status="success" />
                </View>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
                <TouchableOpacity style={styles.actionButton}>
                    <Pencil color={theme.colors.textSecondary} size={20} />
                    <Text style={styles.actionText}>Editar Perfil</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                    <FileUp color={theme.colors.textSecondary} size={20} />
                    <Text style={styles.actionText}>Actualizar Documentos</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                    <HelpCircle color={theme.colors.textSecondary} size={20} />
                    <Text style={styles.actionText}>Ayuda</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, styles.logoutButton]}>
                    <LogOut color={theme.colors.error} size={20} />
                    <Text style={styles.logoutText}>Cerrar Sesión</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

function InfoRow({ icon: Icon, label, value, status }: { icon: typeof Phone; label: string; value: string; status?: 'success' | 'warning' | 'error' }) {
    return (
        <View style={infoRowStyles.row}>
            <Icon color={theme.colors.textSecondary} size={18} />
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
        gap: 8,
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
    ratingValue: {
        color: theme.colors.textPrimary,
        fontSize: 16,
        fontWeight: 'bold',
    },
    ratingTrips: {
        color: theme.colors.textSecondary,
        fontSize: 14,
    },
    verifiedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: `${theme.colors.success}20`,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
        borderRadius: theme.borderRadius.full,
        marginTop: theme.spacing.md,
        gap: 6,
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
        gap: 12,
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
