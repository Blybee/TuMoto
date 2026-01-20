/**
 * TuMoto Design System Theme
 * Paleta de colores y tokens de diseño
 */

export const theme = {
    colors: {
        // Primario - Call to Action
        primary: '#00FF66',           // Verde Neón
        primaryDark: '#00CC52',       // Verde para hover

        // Fondos
        background: '#0A1A0F',        // Negro Profundo (matiz verdoso)
        surface: '#15261B',           // Gris Verdoso Oscuro
        surfaceLight: '#1E3328',      // Para hover states

        // Texto
        textPrimary: '#FFFFFF',       // Títulos, precios
        textSecondary: '#B0B0B0',     // Etiquetas, placeholders
        textMuted: '#6B7280',         // Texto deshabilitado

        // Semánticos
        error: '#FF4D4D',             // Rechazar, SOS, errores
        errorLight: '#FF6B6B',
        success: '#1DB954',           // Finalizar viaje
        successLight: '#22C55E',
        warning: '#F59E0B',           // Advertencias
        info: '#3B82F6',              // Información

        // Bordes
        border: '#2D3D35',
        borderLight: '#3D4D45',
    },

    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32,
        xxl: 48,
    },

    borderRadius: {
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
        full: 9999,
    },

    typography: {
        fontFamily: {
            regular: 'System',
            medium: 'System',
            bold: 'System',
        },
        fontSize: {
            xs: 12,
            sm: 14,
            base: 16,
            lg: 18,
            xl: 20,
            xxl: 24,
            xxxl: 32,
        },
        lineHeight: {
            tight: 1.2,
            normal: 1.5,
            relaxed: 1.75,
        },
    },

    shadows: {
        sm: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.2,
            shadowRadius: 2,
            elevation: 2,
        },
        md: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 4,
            elevation: 4,
        },
        lg: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
        },
    },
} as const;

export type Theme = typeof theme;
export type ThemeColors = keyof typeof theme.colors;
export type ThemeSpacing = keyof typeof theme.spacing;
