import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { theme } from '@tumoto/types';
import { User, Home, Briefcase, Bell, Lock, HelpCircle, LogOut, ChevronRight } from 'lucide-react-native';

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
                    <User color={theme.colors.primary} size={40} />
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
                        <Home color={theme.colors.textSecondary} size={24} />
                        <View style={styles.placeInfo}>
                            <Text style={styles.placeLabel}>Casa</Text>
                            <Text style={styles.placeAddress}>Toca para agregar</Text>
                        </View>
                        <ChevronRight color={theme.colors.textMuted} size={20} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.placeItem}>
                        <Briefcase color={theme.colors.textSecondary} size={24} />
                        <View style={styles.placeInfo}>
                            <Text style={styles.placeLabel}>Trabajo</Text>
                            <Text style={styles.placeAddress}>Toca para agregar</Text>
                        </View>
                        <ChevronRight color={theme.colors.textMuted} size={20} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Settings */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Configuración</Text>
                <View style={styles.card}>
                    <TouchableOpacity style={styles.menuItem}>
                        <Bell color={theme.colors.textSecondary} size={20} />
                        <Text style={styles.menuLabel}>Notificaciones</Text>
                        <ChevronRight color={theme.colors.textMuted} size={20} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.menuItem}>
                        <Lock color={theme.colors.textSecondary} size={20} />
                        <Text style={styles.menuLabel}>Privacidad</Text>
                        <ChevronRight color={theme.colors.textMuted} size={20} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.menuItem}>
                        <HelpCircle color={theme.colors.textSecondary} size={20} />
                        <Text style={styles.menuLabel}>Ayuda</Text>
                        <ChevronRight color={theme.colors.textMuted} size={20} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Logout */}
            <TouchableOpacity style={styles.logoutButton}>
                <LogOut color={theme.colors.error} size={20} />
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
        gap: 12,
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
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        gap: 12,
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
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
    },
    logoutText: {
        color: theme.colors.error,
        fontSize: 16,
        fontWeight: '500',
    },
});
