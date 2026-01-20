/**
 * TuMoto Entities
 * Modelos de dominio compartidos
 */

// Firebase Timestamp type placeholder (to avoid firebase dependency in types)
export interface Timestamp {
    seconds: number;
    nanoseconds: number;
    toDate(): Date;
}

export interface GeoPoint {
    latitude: number;
    longitude: number;
}

// ============ USER ENTITIES ============

export type UserRole = 'driver' | 'passenger' | 'admin';

export interface BaseUser {
    id: string;
    phone: string;
    name: string;
    photoUrl?: string;
    createdAt: Timestamp;
    updatedAt: Timestamp;
}

export interface Driver extends BaseUser {
    role: 'driver';
    plate: string;                    // Placa del vehículo (ABC-123)
    vehicleModel?: string;
    vehicleColor?: string;
    isVerified: boolean;
    isEnabled: boolean;               // Habilitado para operar (admin toggle)
    verificationStatus: VerificationStatus;
    rating: number;
    totalTrips: number;
    pendingCommission: number;        // Comisión pendiente de pago
}

export interface Passenger extends BaseUser {
    role: 'passenger';
    savedLocations: SavedLocation[];
}

export interface SavedLocation {
    id: string;
    label: string;
    coordinates: GeoPoint;
    isColloquial: boolean;
}

// ============ VERIFICATION ============

export type DocumentStatus = 'pending' | 'approved' | 'rejected';
export type VerificationStatus = 'incomplete' | 'pending' | 'approved' | 'rejected';

export interface DriverVerification {
    driverId: string;
    profilePhoto: DocumentInfo;
    license: DocumentInfo;
    soat: DocumentInfo & { policyNumber?: string };
    dni: { front: DocumentInfo; back: DocumentInfo };
    overallStatus: VerificationStatus;
    submittedAt?: Timestamp;
    reviewedAt?: Timestamp;
    reviewedBy?: string;
    rejectionReason?: string;
}

export interface DocumentInfo {
    url: string;
    status: DocumentStatus;
    uploadedAt: Timestamp;
}

// ============ TRIP ENTITIES ============

export type TripStatus =
    | 'open'              // Solicitud abierta
    | 'negotiating'       // En negociación
    | 'accepted'          // Conductor aceptó
    | 'en_camino_pickup'  // Conductor yendo a recoger
    | 'esperando'         // En punto de recogida
    | 'en_curso'          // Viaje activo
    | 'completado'        // Llegó a destino
    | 'cancelado';        // Cancelado

export type PaymentMethod = 'cash' | 'yape' | 'plin';

export interface TripDestination {
    type: 'geocoded' | 'colloquial';
    displayName: string;
    coordinates?: GeoPoint;
    colloquialName?: string;
}

export interface TripRequest {
    id: string;
    passengerId: string;
    passengerName: string;
    passengerPhoto?: string;
    origin: {
        coordinates: GeoPoint;
        address: string;
    };
    destination: TripDestination;
    offeredPrice: number;
    paymentMethod: PaymentMethod;
    status: TripStatus;
    counterOffers: CounterOffer[];
    acceptedOffer?: {
        driverId: string;
        finalPrice: number;
    };
    createdAt: Timestamp;
    expiresAt: Timestamp;
}

export interface CounterOffer {
    driverId: string;
    driverName: string;
    driverPhoto?: string;
    amount: number;
    timestamp: Timestamp;
}

export interface CompletedTrip {
    id: string;
    tripId: string;
    driverId: string;
    passengerId: string;
    origin: GeoPoint;
    originAddress: string;
    destination: GeoPoint;
    destinationName: string;
    distance: number;              // metros
    duration: number;              // segundos
    finalPrice: number;
    paymentMethod: PaymentMethod;
    driverRating?: number;
    passengerRating?: number;
    completedAt: Timestamp;
}

// ============ COMMISSION ENTITIES ============

export interface DailyCommissionSummary {
    id: string;
    driverId: string;
    date: string;                     // "2026-01-18"
    totalTrips: number;
    chargeableTrips: number;          // Viajes pares
    trips: TripCommission[];
    totalCommission: number;
    isPaid: boolean;
    paidAt?: Timestamp;
}

export interface TripCommission {
    tripId: string;
    tripNumber: number;               // Número del viaje en el día
    price: number;
    commission: number;               // 0 si impar
}

// ============ COLLOQUIAL LOCATIONS ============

export interface ColloquialLocation {
    id: string;
    label: string;
    normalizedLabel: string;          // lowercase para búsqueda
    coordinates: GeoPoint;
    geohash: string;
    createdBy: string;
    createdAt: Timestamp;
    usageCount: number;
    district: string;
    isOfficial: boolean;              // Aprobado por admin
}

// ============ REALTIME DATABASE ============

export interface DriverLocation {
    l: [number, number];              // [lat, lng]
    g: string;                        // geohash
    bearing: number;
    status: 'libre' | 'ocupado' | 'offline';
    updatedAt: number;                // timestamp ms
}
