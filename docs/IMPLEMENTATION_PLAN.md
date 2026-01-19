# TuMoto - Plan de Implementación por Fases

> Roadmap técnico para el desarrollo de la aplicación TuMoto

---

## 📋 Resumen Ejecutivo

Este documento detalla el plan de implementación del MVP de TuMoto, organizado en **6 fases** progresivas. Cada fase incluye objetivos específicos, entregables, dependencias técnicas y criterios de aceptación.

**Duración estimada total:** 16-20 semanas

---

## 🗓️ Cronograma General

```
FASE 1 ── FASE 2 ── FASE 3 ── FASE 4 ── FASE 5 ── FASE 6
   │        │        │        │        │        │
   ▼        ▼        ▼        ▼        ▼        ▼
Fundación  Auth   Mapas  Pasajero Comisiones Lanzamiento
2 sem    3 sem   4 sem   3 sem    2 sem    2-4 sem
```

---

## 📦 Fase 1: Fundación y Setup del Proyecto

**Duración:** 2 semanas  
**Objetivo:** Establecer la infraestructura base del proyecto

### Sprint 1.1: Inicialización del Monorepo

#### Tareas

- [ ] Crear proyecto Expo con TypeScript
  ```bash
  npx create-expo-app@latest TuMotoDriver --template tabs
  ```

- [ ] Configurar monorepo con pnpm workspaces
  ```
  apps/driver/          # App React Native (Conductor)
  apps/passenger/       # App React Native (Pasajero)
  apps/admin/           # Web Admin
  packages/firebase/    # Config compartida
  packages/types/       # TypeScript types
  packages/utils/       # Utilidades comunes
  ```

- [ ] Configurar ESLint + Prettier
- [ ] Configurar Husky para pre-commit hooks
- [ ] Crear archivo `.env.example` con variables necesarias

#### Entregables

| Artefacto | Descripción |
|-----------|-------------|
| `package.json` (root) | Configuración del monorepo |
| `apps/driver/app.json` | Configuración Expo Conductor |
| `apps/passenger/app.json` | Configuración Expo Pasajero |
| `.github/workflows/` | CI/CD básico |

---

### Sprint 1.2: Setup de Firebase

#### Tareas

- [ ] Crear proyecto Firebase en consola
- [ ] Habilitar servicios:
  - Firebase Authentication (Phone + Email)
  - Realtime Database
  - Cloud Firestore
  - Cloud Storage
  - Cloud Functions
  - Cloud Messaging

- [ ] Configurar reglas de seguridad iniciales

**Firestore Rules (inicial):**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Bloquear todo por defecto
    match /{document=**} {
      allow read, write: if false;
    }
    
    // Usuarios autenticados pueden leer su perfil
    match /drivers/{driverId} {
      allow read: if request.auth != null && request.auth.uid == driverId;
      allow write: if request.auth != null && request.auth.uid == driverId;
    }
  }
}
```

**RTDB Rules (inicial):**
```json
{
  "rules": {
    "drivers_location": {
      "$driverId": {
        ".read": true,
        ".write": "auth != null && auth.uid === $driverId"
      }
    }
  }
}
```

- [ ] Crear package `packages/firebase` con configuración compartida

#### Entregables

| Artefacto | Descripción |
|-----------|-------------|
| `firebase.json` | Configuración de servicios |
| `firestore.rules` | Reglas de seguridad Firestore |
| `database.rules.json` | Reglas de seguridad RTDB |
| `packages/firebase/` | SDK configurado para RN |

---

### Sprint 1.3: Sistema de Diseño Base

#### Tareas

- [ ] Crear tema global con paleta de colores
  ```typescript
  // packages/types/theme.ts
  export const theme = {
    colors: {
      primary: '#00FF66',      // Verde Neón
      background: '#0A1A0F',   // Negro Profundo
      surface: '#15261B',      // Gris Verdoso
      textPrimary: '#FFFFFF',
      textSecondary: '#B0B0B0',
      error: '#FF4D4D',
      success: '#1DB954',
    },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
    borderRadius: { sm: 8, md: 12, lg: 16, xl: 24 },
  };
  ```

- [ ] Crear componentes base (atoms):
  - `Button` (primary, secondary, danger)
  - `Input` (text, phone, plate)
  - `Card`
  - `Typography` (heading, body, caption)
  - `StatusBadge`

- [ ] Configurar navegación base con React Navigation
- [ ] Implementar estructura FSD en `apps/driver/src/`

#### Entregables

| Artefacto | Descripción |
|-----------|-------------|
| `shared/theme/` | Sistema de diseño |
| `shared/components/` | Componentes reutilizables |
| `app/_layout.tsx` | Layout principal con navegación |

---

## 📦 Fase 2: Autenticación y Onboarding

**Duración:** 3 semanas  
**Objetivo:** Flujo completo de registro, login y verificación de documentos

### Sprint 2.1: Autenticación con Teléfono

#### Tareas

- [ ] Implementar pantalla de Bienvenida
- [ ] Implementar pantalla de Login/Registro
  - Campos: Nombre, Celular, Placa, Contraseña
  - Validación de formato de placa peruana (ABC-123)
  
- [ ] Integrar Firebase Auth con verificación OTP
  ```typescript
  import auth from '@react-native-firebase/auth';
  
  const signInWithPhone = async (phoneNumber: string) => {
    const confirmation = await auth().signInWithPhoneNumber(phoneNumber);
    // Guardar confirmation para verificar código
  };
  ```

- [ ] Crear pantalla de verificación de código OTP
- [ ] Implementar persistencia de sesión
- [ ] Crear estado global de autenticación (Zustand)

#### Entregables

| Pantalla | Archivo |
|----------|---------|
| Bienvenida | `features/auth/screens/WelcomeScreen.tsx` |
| Login | `features/auth/screens/LoginScreen.tsx` |
| OTP | `features/auth/screens/OTPScreen.tsx` |

---

### Sprint 2.2: Verificación de Documentos

#### Tareas

- [ ] Crear pantalla de carga de documentos
  - Foto de Perfil
  - Licencia de Conducir (B-IIc)
  - SOAT Vigente
  - DNI/Cédula (anverso y reverso)

- [ ] Implementar captura de cámara
  ```typescript
  import * as ImagePicker from 'expo-image-picker';
  
  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7, // Compresión para gama baja
      base64: false,
    });
    return result;
  };
  ```

- [ ] Subir documentos a Cloud Storage
- [ ] Crear documento en Firestore con estado de verificación
  ```typescript
  interface DriverVerification {
    driverId: string;
    profilePhoto: { url: string; status: 'pending' | 'approved' | 'rejected' };
    license: { url: string; status: 'pending' | 'approved' | 'rejected' };
    soat: { url: string; policyNumber: string; status: 'pending' | 'approved' | 'rejected' };
    dni: { frontUrl: string; backUrl: string; status: 'pending' | 'approved' | 'rejected' };
    overallStatus: 'incomplete' | 'pending' | 'approved' | 'rejected';
    submittedAt: Timestamp;
  }
  ```

- [ ] Mostrar estado de verificación al conductor
- [ ] Bloquear acceso al mapa hasta aprobación

#### Entregables

| Pantalla | Archivo |
|----------|---------|
| Verificación | `features/verification/screens/VerificationScreen.tsx` |
| Estado | `features/verification/screens/VerificationStatusScreen.tsx` |

---

### Sprint 2.3: Web Admin - Verificación y Mototaxistas

#### Tareas

- [ ] Crear proyecto React + Vite para Admin
  ```bash
  cd apps/admin ; npm create vite@latest . -- --template react-ts
  ```

- [ ] Implementar login con Firebase Admin
- [ ] Crear dashboard de solicitudes pendientes
- [ ] Implementar vista de revisión de documentos
  - Visualización de imágenes
  - Botones Aprobar/Rechazar con razón
  - Verificación cruzada con APIs (SOAT, DNI)

- [ ] **Página Mototaxistas** - Tabla de gestión de conductores
  ```typescript
  interface DriverListItem {
    id: string;
    photoUrl: string;
    name: string;
    plate: string;
    phone: string;
    pendingCommission: number;  // Comisión adeudada
    tripsToday: number;
    isEnabled: boolean;         // Habilitado para operar
    lastPaymentDate: Timestamp;
  }
  ```
  - Columnas: Foto, Nombre, Placa, Teléfono, Comisión Pendiente, Viajes Hoy, Estado (Toggle)
  - Filtros: Todos, Habilitados, Deshabilitados, Con deuda
  - Acción: Toggle para habilitar/deshabilitar manualmente

- [ ] Crear Cloud Function para notificar al conductor
  ```typescript
  export const onVerificationUpdate = functions.firestore
    .document('verifications/{driverId}')
    .onUpdate(async (change, context) => {
      const before = change.before.data();
      const after = change.after.data();
      
      if (before.overallStatus !== 'approved' && after.overallStatus === 'approved') {
        await sendNotification(context.params.driverId, {
          title: '¡Felicidades!',
          body: 'Tu cuenta ha sido verificada. Ya puedes recibir viajes.',
        });
      }
    });
  ```

#### Entregables

| Página | Archivo |
|--------|---------|
| Dashboard | `apps/admin/src/pages/Dashboard.tsx` |
| Verificación | `apps/admin/src/pages/VerificationReview.tsx` |
| Mototaxistas | `apps/admin/src/pages/Mototaxistas.tsx` |

---

## 📦 Fase 3: Mapas y Geolocalización

**Duración:** 4 semanas  
**Objetivo:** Implementar mapa con ubicación en tiempo real y solicitudes cercanas

### Sprint 3.1: Integración de Mapas

#### Tareas

- [ ] Instalar y configurar `react-native-maps`
  ```bash
  npx expo install react-native-maps
  ```

- [ ] Crear componente `MapWrapper` abstracto (futuro Mapbox)
- [ ] Implementar pantalla principal del conductor
  - Mapa centrado en ubicación actual
  - Marcador del conductor
  - Indicador de estado (Conectado/Desconectado)

- [ ] Agregar filtros:
  - Radio de búsqueda (1km, 2km, 5km)
  - Método de pago (Efectivo/Yape/Plin)

#### Entregables

| Componente | Archivo |
|------------|---------|
| MapWrapper | `shared/components/MapWrapper.tsx` |
| Mapa Principal | `features/map/screens/MapScreen.tsx` |

---

### Sprint 3.2: Geolocalización en Segundo Plano

#### Tareas

- [ ] Integrar `react-native-background-geolocation`
- [ ] Configurar Expo Config Plugin para permisos Android
  ```json
  // app.json
  {
    "plugins": [
      ["react-native-background-geolocation", {
        "license": "YOUR_LICENSE_KEY"
      }]
    ]
  }
  ```

- [ ] Implementar detección de movimiento (Motion Activity)
- [ ] Configurar envío nativo de ubicación a RTDB
  ```javascript
  BackgroundGeolocation.configure({
    desiredAccuracy: BackgroundGeolocation.DESIRED_ACCURACY_HIGH,
    stationaryRadius: 25,
    notificationTitle: "TuMoto Activo",
    notificationText: "Recibiendo solicitudes",
    url: "https://us-central1-tumoto.cloudfunctions.net/updateLocation",
    httpRootProperty: '.',
    locationAuthorizationRequest: 'Always',
  });
  ```

- [ ] Actualizar estructura RTDB con Geohash
  ```json
  {
    "drivers_location": {
      "uid123": {
        "l": [-12.0464, -77.0428],
        "g": "6mc5",
        "bearing": 120,
        "status": "libre",
        "updatedAt": 1642345678
      }
    }
  }
  ```

- [ ] Implementar indicador de batería y optimización

#### Entregables

| Archivo | Descripción |
|---------|-------------|
| `services/LocationService.ts` | Servicio de geolocalización |
| `hooks/useBackgroundLocation.ts` | Hook para gestionar ubicación |

---

### Sprint 3.3: Solicitudes Cercanas (GeoQueries)

#### Tareas

- [ ] Implementar cálculo de Geohash con `ngeohash`
- [ ] Crear query de conductores cercanos usando `geofire-common`
  ```typescript
  import { geohashQueryBounds, distanceBetween } from 'geofire-common';
  
  const getNearbyDrivers = async (center: [number, number], radiusKm: number) => {
    const bounds = geohashQueryBounds(center, radiusKm * 1000);
    const promises = bounds.map((b) => {
      return rtdb.ref('drivers_location')
        .orderByChild('g')
        .startAt(b[0])
        .endAt(b[1])
        .once('value');
    });
    // Filtrar por distancia real
  };
  ```

- [ ] Mostrar lista de solicitudes cercanas (desde Firestore)
- [ ] Implementar real-time listener para nuevas solicitudes
- [ ] Crear tarjeta de solicitud con:
  - Foto del pasajero
  - Origen y destino
  - Distancia al pickup
  - Precio ofertado

#### Entregables

| Componente | Archivo |
|------------|---------|
| Lista de Solicitudes | `features/map/components/NearbyRequestsList.tsx` |
| Tarjeta de Solicitud | `features/map/components/RequestCard.tsx` |

---

## 📦 Fase 4: Negociación y Viajes

**Duración:** 3 semanas  
**Objetivo:** Sistema de negociación de precios y tracking de viajes

### Sprint 4.1: Flujo de Negociación

#### Tareas

- [ ] Crear pantalla de detalle de solicitud
  - Mapa con ruta (origen → destino)
  - Datos del pasajero
  - Oferta inicial del pasajero

- [ ] Implementar sistema de contraoferta
  - Botones rápidos: +S/1.00, +S/2.00, +S/0.50
  - Campo de monto personalizado
  - Timer de expiración (ej. 60 segundos)

- [ ] Crear Cloud Function para match
  ```typescript
  // Estructura de solicitud
  interface TripRequest {
    passengerId: string;
    origin: { lat: number; lng: number; address: string };
    destination: { lat: number; lng: number; address: string };
    offeredPrice: number;
    status: 'open' | 'negotiating' | 'accepted' | 'cancelled';
    counterOffers: {
      driverId: string;
      amount: number;
      timestamp: Timestamp;
    }[];
    acceptedOffer?: {
      driverId: string;
      finalPrice: number;
    };
  }
  ```

- [ ] Implementar notificaciones push para:
  - Nueva contraoferta recibida (pasajero)
  - Oferta aceptada (conductor)
  - Solicitud cancelada (ambos)

#### Entregables

| Pantalla | Archivo |
|----------|---------|
| Detalle Solicitud | `features/negotiation/screens/RequestDetailScreen.tsx` |
| Contraoferta | `features/negotiation/components/CounterOfferPanel.tsx` |

---

### Sprint 4.2: Viaje en Curso

#### Tareas

- [ ] Crear pantalla de viaje activo
  - Mapa con ruta animada
  - Timer de viaje
  - Datos del pasajero
  - Precio acordado
  - Método de pago

- [ ] Implementar estados del viaje:
  1. `en_camino_pickup` - Conductor yendo a recoger
  2. `esperando` - En punto de recogida
  3. `en_curso` - Viaje activo
  4. `completado` - Llegó a destino
  5. `cancelado` - Cancelado por alguna parte

- [ ] Crear slider "Desliza para finalizar"
- [ ] Implementar acciones durante viaje:
  - Llamar al pasajero
  - Chat rápido (mensajes predefinidos)
  - Botón SOS

- [ ] Registrar viaje completado en Firestore
  ```typescript
  interface CompletedTrip {
    tripId: string;
    driverId: string;
    passengerId: string;
    origin: GeoPoint;
    destination: GeoPoint;
    distance: number;
    duration: number;
    finalPrice: number;
    paymentMethod: 'cash' | 'yape' | 'plin';
    rating?: number;
    completedAt: Timestamp;
  }
  ```

#### Entregables

| Pantalla | Archivo |
|----------|---------|
| Viaje Activo | `features/trips/screens/ActiveTripScreen.tsx` |
| Slider Finalizar | `features/trips/components/FinishSlider.tsx` |

---

### Sprint 4.3: Historial y Estadísticas

#### Tareas

- [ ] Crear pantalla de historial de viajes
  - Filtros: Hoy, Esta Semana, Este Mes
  - Lista de viajes con detalles
  - Resumen de ganancias

- [ ] Implementar query paginada a Firestore
  ```typescript
  const getTripsHistory = async (driverId: string, filter: DateFilter) => {
    return firestore()
      .collection('completedTrips')
      .where('driverId', '==', driverId)
      .where('completedAt', '>=', filter.startDate)
      .orderBy('completedAt', 'desc')
      .limit(20)
      .get();
  };
  ```

- [ ] Crear componente de tarjeta de viaje histórico
- [ ] Mostrar estadísticas:
  - Ganancias del período
  - Número de viajes
  - Tasa de aceptación

#### Entregables

| Pantalla | Archivo |
|----------|---------|
| Historial | `features/trips/screens/HistoryScreen.tsx` |
| Tarjeta Viaje | `features/trips/components/TripHistoryCard.tsx` |

---

## 📦 Fase 5: App Pasajero y Destinos Coloquiales

**Duración:** 3 semanas  
**Objetivo:** Implementar la app del pasajero con sistema de destinos coloquiales

### Sprint 5.1: App Pasajero - Autenticación y Booking

#### Tareas

- [ ] Crear app `apps/passenger` con Expo
  ```bash
  cd apps ; npx create-expo-app@latest TuMotoPassenger --template tabs
  ```

- [ ] Implementar autenticación con teléfono (reutilizar lógica de driver)
- [ ] Crear pantalla de solicitud de viaje
  - Input de origen (ubicación actual o búsqueda)
  - Input de destino (búsqueda o texto libre)
  - Campo de precio sugerido

- [ ] Implementar sistema de **destino texto libre**
  ```typescript
  interface TripDestination {
    type: 'geocoded' | 'colloquial';
    displayName: string;        // Lo que ve el usuario
    coordinates?: GeoPoint;     // Solo si es geocoded
    colloquialName?: string;    // Nombre coloquial ingresado
  }
  ```

- [ ] Lógica de detección:
  ```typescript
  const handleDestinationInput = async (text: string) => {
    // 1. Intentar geocodificar con Google Places
    const places = await searchPlaces(text);
    
    if (places.length > 0) {
      // Mostrar sugerencias de Google
      return { type: 'geocoded', suggestions: places };
    } else {
      // No encontrado - usar como nombre coloquial
      return { type: 'colloquial', name: text };
    }
  };
  ```

#### Entregables

| Pantalla | Archivo |
|----------|---------|
| Home Pasajero | `apps/passenger/features/booking/screens/HomeScreen.tsx` |
| Búsqueda Destino | `apps/passenger/features/booking/screens/SearchDestination.tsx` |

---

### Sprint 5.2: Modal de Guardado de Ubicación Coloquial

#### Tareas

- [ ] Al finalizar viaje con destino coloquial, mostrar modal:
  ```typescript
  interface SaveLocationModalProps {
    colloquialName: string;     // Nombre que ingresó el pasajero
    currentLocation: GeoPoint;  // Ubicación GPS real al finalizar
    onSave: (label: string) => void;
    onDismiss: () => void;
  }
  ```

- [ ] Componente del modal:
  - Mostrar mapa con pin en ubicación actual
  - Input editable con el nombre coloquial
  - Botón "Guardar" y "No, gracias"

- [ ] Guardar en colección global de Firestore:
  ```typescript
  // Colección: colloquialLocations
  interface ColloquialLocation {
    id: string;
    label: string;           // "La Cachina"
    normalizedLabel: string; // "la cachina" (para búsqueda)
    coordinates: GeoPoint;
    geohash: string;         // Para queries por zona
    createdBy: string;       // userId
    createdAt: Timestamp;
    usageCount: number;
    district: string;
    isOfficial: boolean;     // Aprobado por admin
  }
  ```

- [ ] Guardar en caché local (AsyncStorage) para carga rápida
  ```typescript
  const cacheLocations = async (locations: ColloquialLocation[]) => {
    await AsyncStorage.setItem(
      'cached_colloquial_locations',
      JSON.stringify(locations)
    );
  };
  ```

- [ ] Incrementar `usageCount` cuando otro usuario usa la misma etiqueta

#### Entregables

| Componente | Archivo |
|------------|---------|
| Modal Guardar | `apps/passenger/features/destinations/SaveLocationModal.tsx` |
| Servicio | `apps/passenger/features/destinations/colloquialService.ts` |

---

### Sprint 5.3: Web Admin - Página de Zonas

#### Tareas

- [ ] Crear página "Zonas" en Web Admin
- [ ] Tabla con ubicaciones coloquiales guardadas:
  | Columna | Descripción |
  |---------|-------------|
  | Etiqueta | Nombre coloquial |
  | Coordenadas | Lat/Lng |
  | Distrito | Zona geográfica |
  | Usos | Cantidad de veces usado |
  | Creado por | Usuario original |
  | Oficial | ✅/❌ (toggle) |
  | Acciones | Ver en mapa, Editar |

- [ ] Funcionalidades:
  - Filtrar por distrito
  - Buscar por etiqueta
  - Identificar etiquetas similares (fuzzy matching)
  - Marcar como "oficial" para autocompletar
  - Merge de ubicaciones duplicadas

- [ ] Mapa interactivo con clusters de ubicaciones

- [ ] Cloud Function para detectar patrones:
  ```typescript
  // Trigger cuando se crea nueva ubicación
  export const onColloquialLocationCreated = functions.firestore
    .document('colloquialLocations/{locationId}')
    .onCreate(async (snap, context) => {
      const data = snap.data();
      
      // Buscar ubicaciones similares cercanas
      const similar = await findSimilarLocations(
        data.normalizedLabel,
        data.coordinates,
        500 // metros de radio
      );
      
      if (similar.length > 0) {
        // Notificar al admin para revisar posible duplicado
        await createAdminNotification('duplicate_location', {
          newLocationId: context.params.locationId,
          similarIds: similar.map(s => s.id),
        });
      }
    });
  ```

#### Entregables

| Página | Archivo |
|--------|---------|
| Zonas | `apps/admin/src/pages/Zones.tsx` |
| Mapa Clusters | `apps/admin/src/components/ZonesMap.tsx` |

---

## 📦 Fase 6: Comisiones, Optimización y Lanzamiento

**Duración:** 2-4 semanas  
**Objetivo:** Sistema de comisiones alternadas y preparación para producción

### Sprint 6.1: Sistema de Comisiones Alternadas

#### Tareas

- [ ] Implementar lógica de comisión por viaje alternado
  ```typescript
  // Cálculo de comisión
  const calculateCommission = (tripPrice: number): number => {
    // Cada rango de S/2 incrementa S/0.20
    const baseRange = 2;
    const commissionPerRange = 0.20;
    const rangeIndex = Math.floor((tripPrice - baseRange) / 2) + 1;
    return rangeIndex * commissionPerRange;
  };
  
  // Determinar si el viaje paga comisión (viajes pares)
  const shouldChargeCommission = (tripNumber: number): boolean => {
    return tripNumber % 2 === 0; // Viajes 2, 4, 6...
  };
  ```

- [ ] Crear pantalla de resumen de comisiones del día
  - Lista de viajes con indicador de comisión
  - Total a pagar
  - Estado: Pendiente / Pagado

- [ ] Estructura en Firestore:
  ```typescript
  interface DailyCommissionSummary {
    driverId: string;
    date: string;              // "2026-01-18"
    totalTrips: number;
    chargeableTrips: number;   // Viajes pares
    trips: {
      tripId: string;
      tripNumber: number;
      price: number;
      commission: number;      // 0 si impar
    }[];
    totalCommission: number;
    isPaid: boolean;
    paidAt?: Timestamp;
  }
  ```

- [ ] Cloud Function para generar resumen al final del día
  ```typescript
  // Scheduled function - ejecutar a las 11:59 PM
  export const generateDailyCommissions = functions.pubsub
    .schedule('59 23 * * *')
    .timeZone('America/Lima')
    .onRun(async (context) => {
      const activeDrivers = await getActiveDriversToday();
      
      for (const driver of activeDrivers) {
        await generateCommissionSummary(driver.id);
        await sendNotification(driver.id, {
          title: 'Resumen del día',
          body: `Tienes S/ ${driver.totalCommission} pendiente de pago.`,
        });
      }
    });
  ```

- [ ] Bloquear conductor si no paga comisión del día anterior
  ```typescript
  const canDriverOperate = async (driverId: string): Promise<boolean> => {
    const driver = await getDriver(driverId);
    
    // Verificar habilitación manual (desde Web Admin)
    if (!driver.isEnabled) return false;
    
    // Verificar comisiones pendientes
    const pendingCommission = await getPendingCommission(driverId);
    if (pendingCommission > 0) return false;
    
    return true;
  };
  ```

#### Entregables

| Pantalla | Archivo |
|----------|---------|
| Resumen Comisiones | `features/commissions/screens/CommissionSummaryScreen.tsx` |
| Historial Comisiones | `features/commissions/screens/CommissionHistoryScreen.tsx` |

---

### Sprint 6.2: Optimización y Testing

#### Tareas

- [ ] Habilitar Hermes Engine
  ```json
  // app.json
  { "expo": { "jsEngine": "hermes" } }
  ```

- [ ] Convertir imágenes a WebP
- [ ] Implementar Code Splitting con React.lazy
- [ ] Probar en dispositivo gama baja (Samsung A03/Redmi 9A)
- [ ] Medir métricas:
  - Time to Interactive (TTI)
  - Consumo de memoria
  - Consumo de batería (8 horas activas)

- [ ] Escribir tests unitarios para lógica crítica:
  - Cálculo de Geohash
  - Validación de placa
  - Estados del viaje

- [ ] Configurar Crashlytics/Sentry

#### Entregables

| Archivo | Descripción |
|---------|-------------|
| `__tests__/` | Tests unitarios |
| `PERFORMANCE_REPORT.md` | Métricas de rendimiento |

---

### Sprint 6.3: Despliegue y Lanzamiento

#### Tareas

- [ ] Configurar EAS Build para Android
  ```bash
  eas build --platform android --profile production
  ```

- [ ] Crear cuenta de Google Play Developer
- [ ] Preparar assets para tienda:
  - Screenshots
  - Feature Graphic
  - Descripción corta/larga
  - Política de privacidad

- [ ] Configurar EAS Update para OTA
- [ ] Deploy de Cloud Functions a producción
- [ ] Deploy de Web Admin a Firebase Hosting
- [ ] Monitoreo inicial post-lanzamiento

#### Entregables

| Artefacto | Descripción |
|-----------|-------------|
| APK/AAB firmado | Build de producción |
| Web Admin live | URL: admin.tumoto.app |
| Play Store listing | Página de la app publicada |

---

## ✅ Criterios de Éxito del MVP

| Métrica | Objetivo |
|---------|----------|
| TTI (Time to Interactive) | < 3 segundos en gama baja |
| Consumo batería (8h activo) | < 30% |
| Crash-free rate | > 99% |
| Conductores verificados | 50+ en distrito piloto |
| Viajes completados (semana 1) | 100+ |

---

## 🚨 Riesgos y Mitigaciones

| Riesgo | Impacto | Mitigación |
|--------|---------|------------|
| Rendimiento en gama baja | Alto | Profiling constante, Hermes obligatorio |
| Costos Firebase escalados | Alto | Arquitectura híbrida RTDB+Firestore |
| Cambios en API de Yape | Medio | NotificationListener como backup |
| Rechazo en Play Store | Medio | Permisos justificados, política clara |
| Competencia (InDrive) | Medio | Diferenciación hiper-local |

---

## 📚 Recursos Técnicos

- [Expo Config Plugins](https://docs.expo.dev/config-plugins/introduction/)
- [react-native-background-geolocation](https://github.com/transistorsoft/react-native-background-geolocation)
- [geofire-common](https://github.com/firebase/geofire-js)
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [Firebase Pricing Calculator](https://firebase.google.com/pricing)

---

## 📊 Historial de Revisiones

| Versión | Fecha | Autor | Cambios |
|---------|-------|-------|---------|
| 1.1 | 2026-01-18 | KiubitLabs | Actualizado modelo de negocio a comisiones alternadas, agregada Fase 5 (App Pasajero), nuevas páginas Web Admin |
| 1.0 | 2026-01-18 | KiubitLabs | Versión inicial |
