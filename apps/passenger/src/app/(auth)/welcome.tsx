import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { theme } from '@tumoto/types';
import { ArrowRight } from 'lucide-react-native';

export default function WelcomeScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            {/* Logo */}
            <View style={styles.logoContainer}>
                <View style={styles.logo}>
                    <Text style={styles.logoText}>T</Text>
                </View>
                <Text style={styles.title}>TuMoto</Text>
                <Text style={styles.subtitle}>Tu mototaxi de confianza</Text>
            </View>

            {/* Hero Text */}
            <View style={styles.heroContainer}>
                <Text style={styles.heroTitle}>Viaja seguro,{'\n'}paga justo</Text>
                <Text style={styles.heroSubtitle}>
                    Negocia el precio directamente con el conductor y llega a tu destino sin sorpresas.
                </Text>
            </View>

            {/* CTA Button */}
            <View style={styles.ctaContainer}>
                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => router.push('/(auth)/login')}
                >
                    <Text style={styles.primaryButtonText}>Comenzar</Text>
                    <ArrowRight color={theme.colors.background} size={20} />
                </TouchableOpacity>

                <Text style={styles.termsText}>
                    Al continuar, aceptas nuestros Términos de Servicio y Política de Privacidad.
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        paddingHorizontal: theme.spacing.lg,
        paddingTop: 60,
        paddingBottom: 40,
    },
    logoContainer: {
        alignItems: 'center',
        marginTop: 40,
    },
    logo: {
        width: 80,
        height: 80,
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.xl,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        fontSize: 48,
        fontWeight: 'bold',
        color: theme.colors.background,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: theme.colors.textPrimary,
        marginTop: theme.spacing.md,
    },
    subtitle: {
        fontSize: 16,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
    },
    heroContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingVertical: theme.spacing.xl,
    },
    heroTitle: {
        fontSize: 36,
        fontWeight: 'bold',
        color: theme.colors.textPrimary,
        lineHeight: 44,
    },
    heroSubtitle: {
        fontSize: 16,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.md,
        lineHeight: 24,
    },
    ctaContainer: {
        paddingBottom: theme.spacing.lg,
    },
    primaryButton: {
        backgroundColor: theme.colors.primary,
        paddingVertical: theme.spacing.md,
        borderRadius: theme.borderRadius.lg,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
    },
    primaryButtonText: {
        color: theme.colors.background,
        fontSize: 18,
        fontWeight: 'bold',
    },
    termsText: {
        color: theme.colors.textMuted,
        fontSize: 12,
        textAlign: 'center',
        marginTop: theme.spacing.md,
    },
});
