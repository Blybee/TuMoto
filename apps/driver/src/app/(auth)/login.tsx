import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { theme } from '@tumoto/types';
import { isValidPlate } from '@tumoto/utils';
import { User, Phone, CreditCard, Lock, Loader2 } from 'lucide-react-native';

export default function LoginScreen() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [plate, setPlate] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!name.trim()) newErrors.name = 'Nombre requerido';
        if (!phone.trim() || phone.length < 9) newErrors.phone = 'Teléfono inválido';
        if (!plate.trim() || !isValidPlate(plate)) newErrors.plate = 'Formato: ABC-123';
        if (!password || password.length < 6) newErrors.password = 'Mínimo 6 caracteres';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validate()) return;

        setIsLoading(true);
        // TODO: Implement Firebase Auth
        console.log('Login:', { name, phone, plate });
        setTimeout(() => {
            setIsLoading(false);
            router.replace('/(auth)/verification');
        }, 1500);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.logoSmall}>
                        <Text style={styles.logoText}>T</Text>
                    </View>
                    <Text style={styles.title}>Registro</Text>
                    <Text style={styles.subtitle}>Ingresa tus datos para comenzar</Text>
                </View>

                {/* Form */}
                <View style={styles.form}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Nombre completo</Text>
                        <View style={[styles.inputWrapper, errors.name && styles.inputError]}>
                            <User color={theme.colors.textMuted} size={20} />
                            <TextInput
                                style={styles.input}
                                value={name}
                                onChangeText={setName}
                                placeholder="Juan Pérez"
                                placeholderTextColor={theme.colors.textMuted}
                            />
                        </View>
                        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Número de celular</Text>
                        <View style={[styles.inputWrapper, errors.phone && styles.inputError]}>
                            <Phone color={theme.colors.textMuted} size={20} />
                            <TextInput
                                style={styles.input}
                                value={phone}
                                onChangeText={setPhone}
                                placeholder="987 654 321"
                                placeholderTextColor={theme.colors.textMuted}
                                keyboardType="phone-pad"
                                maxLength={9}
                            />
                        </View>
                        {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Placa del vehículo</Text>
                        <View style={[styles.inputWrapper, errors.plate && styles.inputError]}>
                            <CreditCard color={theme.colors.textMuted} size={20} />
                            <TextInput
                                style={styles.input}
                                value={plate}
                                onChangeText={(text) => setPlate(text.toUpperCase())}
                                placeholder="ABC-123"
                                placeholderTextColor={theme.colors.textMuted}
                                autoCapitalize="characters"
                                maxLength={7}
                            />
                        </View>
                        {errors.plate && <Text style={styles.errorText}>{errors.plate}</Text>}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Contraseña</Text>
                        <View style={[styles.inputWrapper, errors.password && styles.inputError]}>
                            <Lock color={theme.colors.textMuted} size={20} />
                            <TextInput
                                style={styles.input}
                                value={password}
                                onChangeText={setPassword}
                                placeholder="••••••••"
                                placeholderTextColor={theme.colors.textMuted}
                                secureTextEntry
                            />
                        </View>
                        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
                    </View>
                </View>

                {/* Submit */}
                <TouchableOpacity
                    style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
                    onPress={handleSubmit}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <Loader2 color={theme.colors.background} size={24} />
                    ) : (
                        <Text style={styles.submitButtonText}>Continuar</Text>
                    )}
                </TouchableOpacity>

                <Text style={styles.loginLink}>
                    ¿Ya tienes cuenta? <Text style={styles.loginLinkBold}>Inicia sesión</Text>
                </Text>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: theme.spacing.lg,
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    logoSmall: {
        width: 56,
        height: 56,
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.lg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.colors.background,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.colors.textPrimary,
        marginTop: theme.spacing.md,
    },
    subtitle: {
        fontSize: 14,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
    },
    form: {
        flex: 1,
    },
    inputGroup: {
        marginBottom: theme.spacing.lg,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.sm,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.md,
        paddingHorizontal: theme.spacing.md,
        gap: 12,
    },
    input: {
        flex: 1,
        paddingVertical: theme.spacing.md,
        fontSize: 16,
        color: theme.colors.textPrimary,
    },
    inputError: {
        borderColor: theme.colors.error,
    },
    errorText: {
        color: theme.colors.error,
        fontSize: 12,
        marginTop: theme.spacing.xs,
    },
    submitButton: {
        backgroundColor: theme.colors.primary,
        paddingVertical: theme.spacing.md,
        borderRadius: theme.borderRadius.lg,
        alignItems: 'center',
        marginTop: theme.spacing.lg,
    },
    submitButtonDisabled: {
        opacity: 0.7,
    },
    submitButtonText: {
        color: theme.colors.background,
        fontSize: 18,
        fontWeight: 'bold',
    },
    loginLink: {
        color: theme.colors.textSecondary,
        fontSize: 14,
        textAlign: 'center',
        marginTop: theme.spacing.lg,
    },
    loginLinkBold: {
        color: theme.colors.primary,
        fontWeight: 'bold',
    },
});
