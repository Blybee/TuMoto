import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { theme } from '@tumoto/types';
import { User, FileText, ShieldCheck, CreditCard, Camera, Check, Info } from 'lucide-react-native';

type DocumentType = 'profile' | 'license' | 'soat' | 'dni_front' | 'dni_back';

interface DocumentItem {
    type: DocumentType;
    label: string;
    icon: typeof User;
    uploaded: boolean;
}

export default function VerificationScreen() {
    const router = useRouter();
    const [documents, setDocuments] = useState<DocumentItem[]>([
        { type: 'profile', label: 'Foto de Perfil', icon: User, uploaded: false },
        { type: 'license', label: 'Licencia de Conducir', icon: FileText, uploaded: false },
        { type: 'soat', label: 'SOAT Vigente', icon: ShieldCheck, uploaded: false },
        { type: 'dni_front', label: 'DNI (Anverso)', icon: CreditCard, uploaded: false },
        { type: 'dni_back', label: 'DNI (Reverso)', icon: CreditCard, uploaded: false },
    ]);

    const handleUpload = (type: DocumentType) => {
        // TODO: Implement camera/gallery picker
        setDocuments(docs =>
            docs.map(d => d.type === type ? { ...d, uploaded: true } : d)
        );
    };

    const allUploaded = documents.every(d => d.uploaded);

    const handleSubmit = () => {
        console.log('Submitting verification documents');
        // After submission, show pending status
        router.replace('/(app)/map');
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Verifica tu cuenta</Text>
                <Text style={styles.subtitle}>
                    Sube los siguientes documentos para comenzar a recibir viajes
                </Text>
            </View>

            {/* Documents List */}
            <View style={styles.documentsList}>
                {documents.map((doc) => (
                    <TouchableOpacity
                        key={doc.type}
                        style={[styles.documentCard, doc.uploaded && styles.documentCardUploaded]}
                        onPress={() => handleUpload(doc.type)}
                    >
                        <View style={styles.documentIcon}>
                            <doc.icon color={theme.colors.textSecondary} size={24} />
                        </View>
                        <View style={styles.documentInfo}>
                            <Text style={styles.documentLabel}>{doc.label}</Text>
                            <Text style={[styles.documentStatus, doc.uploaded && styles.documentStatusUploaded]}>
                                {doc.uploaded ? 'Subido' : 'Toca para subir'}
                            </Text>
                        </View>
                        {doc.uploaded ? (
                            <View style={styles.checkmark}>
                                <Check color="white" size={16} />
                            </View>
                        ) : (
                            <Camera color={theme.colors.textSecondary} size={24} />
                        )}
                    </TouchableOpacity>
                ))}
            </View>

            {/* Info Box */}
            <View style={styles.infoBox}>
                <Info color={theme.colors.info} size={20} />
                <Text style={styles.infoText}>
                    Tus documentos serán revisados en un plazo de 24-48 horas. Te notificaremos cuando tu cuenta esté verificada.
                </Text>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
                style={[styles.submitButton, !allUploaded && styles.submitButtonDisabled]}
                onPress={handleSubmit}
                disabled={!allUploaded}
            >
                <Text style={styles.submitButtonText}>Enviar documentos</Text>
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
        padding: theme.spacing.lg,
        paddingTop: 60,
    },
    header: {
        marginBottom: theme.spacing.xl,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.colors.textPrimary,
    },
    subtitle: {
        fontSize: 14,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.sm,
        lineHeight: 20,
    },
    documentsList: {
        marginBottom: theme.spacing.lg,
    },
    documentCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.sm,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    documentCardUploaded: {
        borderColor: theme.colors.success,
        backgroundColor: `${theme.colors.success}10`,
    },
    documentIcon: {
        width: 48,
        height: 48,
        backgroundColor: theme.colors.surfaceLight,
        borderRadius: theme.borderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
    },
    documentInfo: {
        flex: 1,
        marginLeft: theme.spacing.md,
    },
    documentLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: theme.colors.textPrimary,
    },
    documentStatus: {
        fontSize: 12,
        color: theme.colors.textMuted,
        marginTop: 2,
    },
    documentStatusUploaded: {
        color: theme.colors.success,
    },
    checkmark: {
        width: 28,
        height: 28,
        backgroundColor: theme.colors.success,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.xl,
        gap: 12,
    },
    infoText: {
        flex: 1,
        fontSize: 13,
        color: theme.colors.textSecondary,
        lineHeight: 18,
    },
    submitButton: {
        backgroundColor: theme.colors.primary,
        paddingVertical: theme.spacing.md,
        borderRadius: theme.borderRadius.lg,
        alignItems: 'center',
    },
    submitButtonDisabled: {
        opacity: 0.5,
    },
    submitButtonText: {
        color: theme.colors.background,
        fontSize: 18,
        fontWeight: 'bold',
    },
});
