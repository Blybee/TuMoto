# TuMoto - Documentación del Proyecto

> Aplicación móvil de transporte para mototaxis en Perú con modelo de negociación de tarifas

![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS-green)
![Framework](https://img.shields.io/badge/Framework-React%20Native-blue)
![Backend](https://img.shields.io/badge/Backend-Firebase-orange)

---

## 📋 Índice

1. [Visión General](#visión-general)
2. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
3. [Stack Tecnológico](#stack-tecnológico)
4. [Diseño de UI/UX](#diseño-de-uiux)
5. [Modelo de Negocio](#modelo-de-negocio)
6. [Plataformas](#plataformas)
7. [Estructura de Carpetas](#estructura-de-carpetas)

---

## 🎯 Visión General

**TuMoto** es una aplicación de transporte enfocada exclusivamente en el sector de mototaxis en Perú. A diferencia de plataformas tradicionales como Uber o DiDi, TuMoto implementa un modelo de **negociación de tarifas** entre pasajero y conductor, eliminando intermediarios y comisiones porcentuales.

### Propuesta de Valor

| Para el Conductor | Para el Pasajero |
|-------------------|------------------|
| Control total sobre sus tarifas | Transparencia en precios |
| Comisiones micro por viaje alternado | Negociación directa |
| Pago diario según ganancias reales | Verificación de conductores |
| Gestión de documentos digital | Seguridad con tracking en vivo |
| 100% del pago recibido en el viaje | Destinos con nombres coloquiales |

### Diferenciadores Clave

- **Modelo InDrive**: Oferta y contraoferta de precios
- **Micro-Comisiones Alternadas**: Cobro en viajes pares (2, 4, 6...), viajes impares sin comisión
- **Optimizado para gama baja**: Enfocado en dispositivos Android limitados
- **Hiper-local**: Respeta normativas distritales de operación
- **Destinos Coloquiales**: Sistema de guardado y reconocimiento de nombres locales

---

## 🏗️ Arquitectura del Proyecto

### Feature-Sliced Design (FSD) + Clean Architecture Lite

```
┌─────────────────────────────────────────────────────┐
│                    PRESENTATION                      │
│  ┌───────────┐  ┌───────────┐  ┌───────────────────┐ │
│  │  Screens  │  │Components │  │    Navigation     │ │
│  └─────┬─────┘  └─────┬─────┘  └─────────┬─────────┘ │
└────────┼──────────────┼──────────────────┼──────────┘
         │              │                  │
┌────────▼──────────────▼──────────────────▼──────────┐
│                    FEATURES (Slices)                 │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌────────────┐ │
│  │  Auth   │ │   Map   │ │  Trips  │ │Negotiation │ │
│  └────┬────┘ └────┬────┘ └────┬────┘ └─────┬──────┘ │
└───────┼───────────┼───────────┼────────────┼────────┘
        │           │           │            │
┌───────▼───────────▼───────────▼────────────▼────────┐
│                    DOMAIN LAYER                      │
│  ┌───────────┐  ┌───────────┐  ┌───────────────────┐ │
│  │  Entities │  │Use Cases  │  │   Repositories    │ │
│  └───────────┘  └───────────┘  └───────────────────┘ │
└─────────────────────────┬───────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────┐
│                    DATA LAYER                        │
│  ┌───────────┐  ┌───────────┐  ┌───────────────────┐ │
│  │ Firebase  │  │   APIs    │  │   Local Storage   │ │
│  │ (RTDB+FS) │  │ (SOAT,etc)│  │   (AsyncStorage)  │ │
│  └───────────┘  └───────────┘  └───────────────────┘ │
└─────────────────────────────────────────────────────┘
```

### Arquitectura Firebase Híbrida

| Servicio | Uso | Justificación |
|----------|-----|---------------|
| **RTDB** | Ubicación en tiempo real | Cobra por bandwidth, no por operaciones |
| **Firestore** | Perfiles, historial, transacciones | Mejor para consultas complejas |
| **Cloud Functions** | Triggers de estado (no de GPS) | Evita millones de invocaciones |
| **Authentication** | Login con teléfono/email | Integrado con el ecosistema |
| **Storage** | Documentos y fotos de vehículos | CDN incluido |

---

## 💻 Stack Tecnológico

### Mobile App (Driver & Passenger)

| Categoría | Tecnología | Versión Target |
|-----------|------------|----------------|
| **Framework** | React Native | 0.76+ |
| **Plataforma** | Expo (Prebuild) | SDK 52+ |
| **Lenguaje** | TypeScript | 5.x |
| **Navegación** | Expo Router | 4.x |
| **Estado Global** | Zustand | 5.x |
| **Mapas** | react-native-maps | 1.x |
| **Iconografía** | lucide-react-native | 0.x |
| **Geo Background** | react-native-background-geolocation | Commercial |
| **Motor JS** | Hermes | Habilitado |

### Backend (Firebase)

| Servicio | Propósito |
|----------|-----------|
| **Firebase Auth** | Autenticación (OTP Teléfono) |
| **Realtime Database** | Stream de ubicaciones |
| **Cloud Firestore** | Datos estructurados |
| **Cloud Functions** | Lógica de negocio |
| **Cloud Storage** | Documentos y fotos |
| **Cloud Messaging** | Push notifications |

### Web Admin

| Categoría | Tecnología |
|-----------|------------|
| **Framework** | Vite + React |
| **Styling** | Tailwind CSS |
| **Iconografía** | lucide-react |
| **Estado** | TanStack Query |
| **Routing** | react-router-dom |
| **Auth** | Firebase SDK |

---

## 🎨 Diseño de UI/UX

### Paleta de Colores

```css
:root {
  /* Primario - Call to Action */
  --primary: #00FF66;           /* Verde Neón */
  
  /* Fondos */
  --background-base: #0A1A0F;   /* Negro Profundo (matiz verdoso) */
  --surface: #15261B;           /* Gris Verdoso Oscuro */
  
  /* Texto */
  --text-primary: #FFFFFF;      /* Títulos, precios */
  --text-secondary: #B0B0B0;    /* Etiquetas, placeholders */
  
  /* Semánticos */
  --error: #FF4D4D;             /* Rechazar, SOS, errores */
  --success: #1DB954;           /* Finalizar viaje */
}
```

### Jerarquía Visual

| Nivel | Color | Uso |
|-------|-------|-----|
| **Máximo** | `#00FF66` | CTAs, botones principales, indicadores activos |
| **Alto** | `#FFFFFF` | Precios, direcciones, nombres |
| **Medio** | `#15261B` | Tarjetas, contenedores, inputs |
| **Base** | `#0A1A0F` | Fondo general |
| **Secundario** | `#B0B0B0` | Etiquetas, textos legales |

### Iconografía

> **⚠️ IMPORTANTE:** No se permite el uso de emojis en la interfaz de usuario. Todos los iconos deben usar la librería **Lucide**.

| Plataforma | Librería | Importación |
|------------|----------|-------------|
| **Web Admin** | `lucide-react` | `import { Icon } from 'lucide-react'` |
| **Mobile Apps** | `lucide-react-native` | `import { Icon } from 'lucide-react-native'` |

**Ejemplos de iconos comunes:**
- Navegación: `Map`, `Home`, `User`, `History`, `Wallet`
- Acciones: `Check`, `X`, `Pencil`, `Download`, `LogOut`
- Estado: `Circle`, `CheckCircle`, `AlertCircle`, `Loader2`
- Transporte: `Bike`, `MapPin`, `Navigation`

### Pantallas Diseñadas (v1)

| Pantalla | Archivo | Descripción |
|----------|---------|-------------|
| Bienvenida | `bienvenida.png` | Onboarding con CTA principal |
| Login/Registro | `inicio_de_sesion.png` | Autenticación con teléfono y placa |
| Mapa de Solicitudes | `mapa_de_solicitudes.png` | Vista principal del conductor |
| Negociación | `detalles_y_negociacion_de_solicitud.png` | Detalle de oferta con contraoferta |
| Viaje en Curso | `viaje_en_curso.png` | Tracking activo con acciones |
| Verificación | `verificacion_de_documentos.png` | Carga de documentos |
| Perfil | `perfil_del_mototaxista.png` | Datos del conductor y vehículo |
| Historial | `hitorial_de_viajes.png` | Registro de viajes completados |

---

## 💰 Modelo de Negocio

### Sistema de Micro-Comisiones Alternadas

A diferencia de modelos de suscripción fija, TuMoto implementa un sistema de **comisiones por viaje alternado**, lo cual reduce la barrera de entrada y alinea los costos con las ganancias reales del conductor.

#### Tabla de Comisiones por Rango de Precio

| Precio del Viaje | Comisión | Fórmula |
|------------------|----------|---------|
| S/ 2 - 4 | S/ 0.20 | Base |
| S/ 4 - 6 | S/ 0.40 | +0.20 por rango |
| S/ 6 - 8 | S/ 0.60 | +0.20 por rango |
| S/ 8 - 10 | S/ 0.80 | +0.20 por rango |
| S/ 10 - 12 | S/ 1.00 | +0.20 por rango |
| S/ 12 - 14 | S/ 1.20 | +0.20 por rango |
| *Y así sucesivamente...* | | |

#### Mecánica de Cobro Alternado

Durante el día, la comisión se cobra en **viajes pares** (2, 4, 6...) y **no se cobra** en viajes impares (1, 3, 5...):

| N° Viaje | ¿Paga Comisión? | Monto |
|----------|-----------------|-------|
| Viaje 1 | ❌ No | S/ 0 |
| Viaje 2 | ✅ Sí | Según rango |
| Viaje 3 | ❌ No | S/ 0 |
| Viaje 4 | ✅ Sí | Según rango |
| Viaje 5 | ❌ No | S/ 0 |
| Viaje 6 | ✅ Sí | Según rango |

#### Flujo de Recaudación

```
┌────────────────────────────────────────────────────────────────────┐
│                     JORNADA LABORAL DEL CONDUCTOR                   │
└────────────────────────────────────────────────────────────────────┘

  ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
  │ Viaje 1  │   │ Viaje 2  │   │ Viaje 3  │   │ Viaje 4  │   ...
  │ S/ 4.00  │   │ S/ 5.00  │   │ S/ 3.00  │   │ S/ 8.00  │
  │ ❌ S/ 0  │   │ ✅ S/0.40│   │ ❌ S/ 0  │   │ ✅ S/0.60│
  └──────────┘   └──────────┘   └──────────┘   └──────────┘
                              │
                              ▼
              ┌───────────────────────────────┐
              │  AL FINALIZAR EL DÍA          │
              │  ───────────────────────────  │
              │  Resumen de comisiones:       │
              │  • Viaje 2: S/ 0.40           │
              │  • Viaje 4: S/ 0.60           │
              │  ───────────────────────────  │
              │  TOTAL A PAGAR: S/ 1.00       │
              └───────────────────────────────┘
                              │
                              ▼
              ┌───────────────────────────────┐
              │  VERIFICACIÓN DE PAGO         │
              │  (Proceso externo - WhatsApp) │
              │                               │
              │  Conductor envía comprobante  │
              │  de pago (Yape/Plin/Efectivo) │
              │  al equipo de operaciones     │
              └───────────────────────────────┘
                              │
                              ▼
              ┌───────────────────────────────┐
              │  WEB ADMIN: Lista Mototaxistas│
              │                               │
              │  Operador habilita al         │
              │  conductor para el día        │
              │  siguiente (checkbox activo)  │
              └───────────────────────────────┘
```

> [!IMPORTANT]
> El conductor debe pagar sus comisiones pendientes para poder usar la app al día siguiente. Si no paga, su acceso queda deshabilitado hasta que regularice.

---

## 🖥️ Plataformas

### 1. App Móvil Conductor (React Native)

**Usuarios:** Conductores de mototaxis

**Funcionalidades principales:**
- Autenticación con número de teléfono
- Carga y verificación de documentos
- Mapa de solicitudes cercanas (Geohash)
- Sistema de negociación de precios
- Tracking de viaje en tiempo real
- Historial de viajes y ganancias
- Resumen diario de comisiones pendientes

---

### 2. App Móvil Pasajero (React Native)

**Usuarios:** Pasajeros que solicitan viajes

**Funcionalidades principales:**
- Autenticación con número de teléfono
- Solicitud de viaje con origen y destino
- **Sistema de destinos coloquiales** (ver detalle abajo)
- Negociación de precio con conductores
- Tracking del viaje en tiempo real
- Historial de viajes
- Guardado de ubicaciones favoritas

#### Sistema de Destinos Coloquiales

Los pasajeros en Perú frecuentemente usan nombres coloquiales para sus destinos que los servicios de mapas no reconocen (ej: "La Cachina", "El Hueco", "Polvos Azules"). TuMoto implementa un sistema inteligente para manejar esto:

**Flujo de captura de destino:**

```
┌─────────────────────────────────────────────────────────────┐
│  PASAJERO INGRESA DESTINO                                    │
│  ┌─────────────────────────────────────────────────────────┐│
│  │  🔍 "La Cachina"                                        ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┴───────────────┐
              ▼                               ▼
   ┌──────────────────────┐       ┌──────────────────────┐
   │ UBICACIÓN VÁLIDA     │       │ NOMBRE COLOQUIAL     │
   │ (Google Maps la      │       │ (No encontrado en    │
   │ reconoce)            │       │ mapas)               │
   │                      │       │                      │
   │ → Usar coordenadas   │       │ → Guardar como texto │
   │   del mapa           │       │ → Conductor entiende │
   └──────────────────────┘       └──────────────────────┘
                                              │
                                              ▼
                              ┌───────────────────────────────┐
                              │  AL FINALIZAR VIAJE           │
                              │  (Pasajero en destino real)   │
                              │                               │
                              │  ┌─────────────────────────┐  │
                              │  │ 📍 Guardar ubicación    │  │
                              │  │                         │  │
                              │  │ Etiqueta: "La Cachina"  │  │
                              │  │ [Editar nombre]         │  │
                              │  │                         │  │
                              │  │ [Guardar] [No, gracias] │  │
                              │  └─────────────────────────┘  │
                              └───────────────────────────────┘
                                              │
                                              ▼
                              ┌───────────────────────────────┐
                              │  GUARDADO EN:                 │
                              │  • Colección global Firestore │
                              │  • Caché local del usuario    │
                              └───────────────────────────────┘
```

**Estructura de datos:**

```typescript
interface ColloquialLocation {
  id: string;
  label: string;           // Nombre coloquial (ej: "La Cachina")
  coordinates: GeoPoint;   // Ubicación GPS real
  createdBy: string;       // userId del pasajero
  createdAt: Timestamp;
  usageCount: number;      // Veces que se ha usado esta etiqueta
  district: string;        // Distrito para filtrar
}
```

---

### 3. Plataforma Web Admin

**Usuarios:** Equipo de operaciones TuMoto

#### Páginas del Admin

| Página | Descripción |
|--------|-------------|
| **Dashboard** | Métricas operativas generales |
| **Verificación** | Revisión de documentos de conductores |
| **Mototaxistas** | Gestión de conductores y habilitación diaria |
| **Zonas** | Visualización de ubicaciones coloquiales guardadas |
| **Monitoreo** | Viajes activos en tiempo real |
| **Reportes** | Gestión de SOS e incidentes |

#### Página: Mototaxistas

Tabla con todos los conductores registrados para gestionar la habilitación diaria basada en pago de comisiones:

| Columna | Descripción |
|---------|-------------|
| Foto | Foto de perfil del conductor |
| Nombre | Nombre completo |
| Placa | Número de placa del vehículo |
| Teléfono | Número de contacto |
| Comisión Pendiente | Monto adeudado del día anterior |
| Viajes Hoy | Cantidad de viajes realizados |
| **Estado** | ✅ Habilitado / ❌ Deshabilitado (Toggle) |
| Acciones | Ver perfil, Historial de pagos |

> [!NOTE]
> La verificación del pago se realiza externamente vía WhatsApp. El operador marca manualmente el estado como "Habilitado" después de confirmar el comprobante de pago.

#### Página: Zonas (Ubicaciones Coloquiales)

Esta página muestra todas las ubicaciones guardadas por los pasajeros con sus nombres coloquiales, permitiendo identificar patrones y mejorar el sistema de reconocimiento:

| Columna | Descripción |
|---------|-------------|
| Etiqueta | Nombre coloquial guardado |
| Coordenadas | Lat/Lng de la ubicación |
| Distrito | Zona geográfica |
| Usos | Cantidad de veces usado |
| Creado por | Usuario que lo guardó primero |
| Fecha | Fecha de creación |
| Acciones | Ver en mapa, Editar, Aprobar como oficial |

**Funcionalidades:**
- Filtrar por distrito
- Buscar por nombre de etiqueta
- Identificar etiquetas similares (ej: "La Cachina" vs "Cachina")
- Marcar ubicaciones como "oficiales" para autocompletar en la app
- Exportar datos para análisis

---

## 📁 Estructura de Carpetas

```
TuMoto/
├── apps/
│   ├── driver/                 # App React Native (Conductor)
│   │   ├── src/
│   │   │   ├── app/            # Configuración Expo Router
│   │   │   ├── features/       # Feature-Sliced modules
│   │   │   │   ├── auth/
│   │   │   │   ├── map/
│   │   │   │   ├── trips/
│   │   │   │   ├── negotiation/
│   │   │   │   ├── profile/
│   │   │   │   └── commissions/ # Resumen de comisiones diarias
│   │   │   ├── shared/         # Componentes y utils compartidos
│   │   │   └── entities/       # Modelos de dominio
│   │   └── app.json            # Configuración Expo
│   │
│   ├── passenger/              # App React Native (Pasajero)
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── features/
│   │   │   │   ├── auth/
│   │   │   │   ├── booking/     # Solicitud de viaje
│   │   │   │   ├── destinations/ # Destinos coloquiales
│   │   │   │   ├── tracking/
│   │   │   │   └── history/
│   │   │   └── shared/
│   │   └── app.json
│   │
│   └── admin/                  # Web Admin (Next.js)
│       └── src/
│           ├── app/            # App Router
│           │   ├── dashboard/
│           │   ├── verification/
│           │   ├── mototaxistas/
│           │   ├── zones/
│           │   └── monitoring/
│           └── components/
│
├── packages/
│   ├── firebase/               # Configuración Firebase compartida
│   ├── types/                  # TypeScript types compartidos
│   └── utils/                  # Utilidades comunes
│
├── functions/                  # Firebase Cloud Functions
│   └── src/
│       ├── triggers/
│       └── api/
│
├── docs/                       # Documentación
│   ├── README.md               # Este archivo
│   ├── IMPLEMENTATION_PLAN.md  # Plan de implementación por fases
│   └── media/img/              # Mockups de UI
│
└── firebase.json               # Configuración Firebase
```

---

## 🚀 Ejecución de Aplicaciones

pnpm admin dev

pnpm driver start
# O para una plataforma específica
pnpm driver android
pnpm driver ios
pnpm driver web

pnpm passenger start
# O para una plataforma específica
pnpm passenger android
pnpm passenger ios
pnpm passenger web
---

## 📚 Documentación Adicional

- [Plan de Implementación por Fases](./IMPLEMENTATION_PLAN.md)
- [Análisis Técnico Original](./Startup%20App%20_Pisa__%20Stack%20y%20Modelo.md)

---

## 🔗 Referencias

- [React Native Docs](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Feature-Sliced Design](https://feature-sliced.design/)
