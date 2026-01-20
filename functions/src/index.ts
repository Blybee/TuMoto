/**
 * TuMoto Cloud Functions
 * Entry point for all Firebase Cloud Functions
 */

import * as admin from 'firebase-admin';

// Initialize Firebase Admin
admin.initializeApp();

// Export functions
export * from './triggers/verification';
export * from './triggers/commission';
