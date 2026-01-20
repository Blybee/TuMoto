/**
 * Firebase Configuration
 * Shared across web and mobile apps
 */

export interface FirebaseConfig {
    apiKey: string;
    authDomain: string;
    projectId: string;
    storageBucket: string;
    messagingSenderId: string;
    appId: string;
    databaseURL?: string;
}

/**
 * Get Firebase config from environment variables
 * Web apps use VITE_ prefix, Expo apps use EXPO_PUBLIC_ prefix
 */
export const getFirebaseConfig = (): FirebaseConfig => {
    // Check for Vite environment (web)
    if (typeof import.meta !== 'undefined' && import.meta.env) {
        return {
            apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
            authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
            projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
            storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
            messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
            appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
            databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
        };
    }

    // Check for Expo environment (mobile)
    if (typeof process !== 'undefined' && process.env) {
        return {
            apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || '',
            authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
            projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || '',
            storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
            messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
            appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '',
            databaseURL: process.env.EXPO_PUBLIC_FIREBASE_DATABASE_URL,
        };
    }

    throw new Error('Unable to detect environment for Firebase config');
};
