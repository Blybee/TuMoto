/**
 * Validate Peruvian vehicle plate format
 * Format: ABC-123 or AB-1234
 */
export const isValidPlate = (plate: string): boolean => {
    const plateRegex = /^[A-Z]{2,3}-\d{3,4}$/;
    return plateRegex.test(plate.toUpperCase());
};

/**
 * Format phone number for display
 * +51 999 999 999
 */
export const formatPhoneNumber = (phone: string): string => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 9) {
        return `+51 ${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
    }
    if (cleaned.length === 11 && cleaned.startsWith('51')) {
        return `+${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
    }
    return phone;
};

/**
 * Format currency in Peruvian Soles
 */
export const formatCurrency = (amount: number): string => {
    return `S/ ${amount.toFixed(2)}`;
};

/**
 * Calculate commission based on trip price
 * Each S/2 range adds S/0.20 commission
 */
export const calculateCommission = (tripPrice: number): number => {
    if (tripPrice < 2) return 0;
    const baseRange = 2;
    const commissionPerRange = 0.20;
    const rangeIndex = Math.floor((tripPrice - baseRange) / 2) + 1;
    return Math.max(rangeIndex * commissionPerRange, 0.20);
};

/**
 * Check if trip number should be charged commission
 * Only even trips (2, 4, 6...) pay commission
 */
export const shouldChargeCommission = (tripNumber: number): boolean => {
    return tripNumber % 2 === 0;
};

/**
 * Calculate distance between two coordinates in meters
 * Using Haversine formula
 */
export const calculateDistance = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
): number => {
    const R = 6371e3; // Earth radius in meters
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
        Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
        Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
};

/**
 * Format distance for display
 */
export const formatDistance = (meters: number): string => {
    if (meters < 1000) {
        return `${Math.round(meters)} m`;
    }
    return `${(meters / 1000).toFixed(1)} km`;
};

/**
 * Format duration for display
 */
export const formatDuration = (seconds: number): string => {
    if (seconds < 60) {
        return `${seconds} seg`;
    }
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
        return `${minutes} min`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}min`;
};

/**
 * Normalize text for search (lowercase, remove accents)
 */
export const normalizeText = (text: string): string => {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
};
