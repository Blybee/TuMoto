import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { theme } from '@tumoto/types';

export default function ProfileScreen() {
    const passenger = {
        name: 'María García',
        phone: '+51 987 654 321',
        totalTrips: 45,
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Profile Header */}
            <View style={styles.profileHeader}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>👤</Text>
                </View>
                <Text style={styles.name}>{passenger.name}</Text>
                <Text style={styles.phone}>{passenger.phone}</Text>
                <Text style={styles.trips}>{passenger.totalTrips} viajes realizados</Text>
            </View>

            {/* Saved Places */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Lugares guardados</Text>
                <View style={styles.card}>
                    <TouchableOpacity style={styles.placeItem}>
                        <Text style={styles.placeIcon}>🏠</Text>
                        <View style={styles.placeInfo}>
                            <Text style={styles.placeLabel}>Casa</Text>
                            <Text style={styles.placeAddress}>Toca para agregar</Text>
                        </View>
                        <Text style={styles.chevron}>›</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.placeItem}>
                        <Text style={styles.placeIcon}>💼</Text>
                        <View style={styles.placeInfo}>
                            <Text style={styles.placeLabel}>Trabajo</Text>
                            <Text style={styles.placeAddress}>Toca para agregar</Text>
                        </View>
                        <Text style={styles.chevron}>›</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Settings */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Configuración</Text>
                <View style={styles.card}>
                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuIcon}>🔔</Text>
                        <Text style={styles.menuLabel}>Notificaciones</Text>
                        <Text style={styles.chevron}>›</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuIcon}>🔒</Text>
                        <Text style={styles.menuLabel}>Privacidad</Text>
                        <Text style={styles.chevron}>›</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.menuItem}>
                        <Text style={styles.menuIcon}>❓</Text>
                        <Text style={styles.menuLabel}>Ayuda</Text>
                        <Text style={styles.chevron}>›</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Logout */}
            <TouchableOpacity style={styles.logoutButton}>
                <Text style={styles.logoutText}>Cerrar sesión</Text>
            </TouchableOpacity>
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
    profileHeader: {
        alignItems: 'center',
        paddingVertical: theme.spacing.xl,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: theme.colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: theme.colors.primary,
    },
    avatarText: {
        fontSize: 40,
    },
    name: {
        color: theme.colors.textPrimary,
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: theme.spacing.md,
    },
    phone: {
        color: theme.colors.textSecondary,
        fontSize: 14,
        marginTop: theme.spacing.xs,
    },
    trips: {
        color: theme.colors.primary,
        fontSize: 14,
        marginTop: theme.spacing.sm,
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
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        overflow: 'hidden',
    },
    placeItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    placeIcon: {
        fontSize: 24,
        marginRight: theme.spacing.md,
    },
    placeInfo: {
        flex: 1,
    },
    placeLabel: {
        color: theme.colors.textPrimary,
        fontSize: 16,
        fontWeight: '500',
    },
    placeAddress: {
        color: theme.colors.textMuted,
        fontSize: 13,
        marginTop: 2,
    },
    chevron: {
        color: theme.colors.textMuted,
        fontSize: 24,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    menuIcon: {
        fontSize: 20,
        marginRight: theme.spacing.md,
    },
    menuLabel: {
        flex: 1,
        color: theme.colors.textPrimary,
        fontSize: 16,
    },
    logoutButton: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.lg,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.error,
        marginTop: theme.spacing.md,
    },
    logoutText: {
        color: theme.colors.error,
        fontSize: 16,
        fontWeight: '500',
    },
});
