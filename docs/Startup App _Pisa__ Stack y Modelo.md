# **Informe de Investigación Estratégica y Técnica: Arquitectura, Optimización y Modelo de Negocio para "Pisa"**

## **1\. Resumen Ejecutivo y Contexto Estratégico**

El desarrollo de "Pisa", una aplicación de transporte enfocada exclusivamente en el sector de mototaxis en Perú, representa una oportunidad de mercado significativa pero técnicamente compleja. A diferencia del transporte tradicional (taxi remisse o aplicativos como Uber/DiDi), el sector de mototaxis opera bajo dinámicas hiperlocales, con una alta informalidad, dependencia del efectivo y una infraestructura tecnológica del lado del conductor caracterizada por dispositivos Android de gama baja y conectividad intermitente. Para Kiubit Labs, la transición de un stack web (React \+ Vite) a un entorno estrictamente móvil (React Native) es el paso lógico para capitalizar la experiencia existente del equipo en JavaScript y TypeScript, pero requiere un cambio fundamental en la arquitectura de software para priorizar el rendimiento ("performance-first") sobre la velocidad de desarrollo inicial.

Este informe exhaustivo analiza la viabilidad técnica y comercial del proyecto bajo las condiciones del mercado peruano en 2025-2026. Se aborda la selección del stack tecnológico con un enfoque en la eficiencia de renderizado en dispositivos limitados, se detalla una arquitectura híbrida en Firebase para evitar la escalabilidad de costos catastrófica común en apps de geolocalización, y se propone un modelo de negocio basado en "Suscripción/Recarga" que se alinea con la economía diaria del mototaxista peruano, alejándose de las comisiones porcentuales tradicionales que son difíciles de cobrar en una economía de efectivo. Asimismo, se integran soluciones para el desafío de los pagos digitales (Yape/Plin) en ausencia de APIs públicas abiertas, proponiendo mecanismos de verificación automatizada y manual.

## ---

**2\. Análisis del Stack Tecnológico: Transición a Mobile**

Para un equipo con experiencia consolidada en el ecosistema React (React.js, TypeScript, Tailwind, Vite), la elección del framework móvil no es meramente una decisión técnica, sino estratégica. La competencia entre React Native y Flutter se ha intensificado en 2025, pero el contexto de Kiubit Labs inclina la balanza de manera decisiva, siempre que se mitiguen riesgos específicos de rendimiento.

### **2.1 Evaluación Comparativa: React Native vs. Flutter en 2025**

El debate entre React Native y Flutter es central para el éxito del MVP y su posterior escalamiento. Mientras que Flutter utiliza el lenguaje Dart y su propio motor de renderizado (Skia/Impeller) para dibujar cada píxel en la pantalla, React Native actúa como un orquestador que invoca componentes nativos del sistema operativo (Android/iOS) a través de un puente o interfaz.1

#### **2.1.1 La Ventaja Estratégica de React Native para Kiubit Labs**

Dado que el equipo domina TypeScript y React, la curva de aprendizaje de React Native es drásticamente menor que la de Flutter. La lógica de negocio, los hooks personalizados y las utilidades de TypeScript desarrolladas anteriormente pueden reutilizarse en gran medida. Además, en 2025, React Native ha consolidado su "Nueva Arquitectura" basada en Fabric (el nuevo sistema de renderizado) y TurboModules, eliminando el antiguo "Bridge" asíncrono que causaba cuellos de botella. Ahora, JavaScript puede comunicarse de manera síncrona con el código nativo a través de JSI (JavaScript Interface), lo que permite animaciones y gestos de alto rendimiento comparables a los de una aplicación nativa pura.3

| Característica | React Native (con Expo 2025\) | Flutter | Implicancia para Pisa |
| :---- | :---- | :---- | :---- |
| **Lenguaje** | TypeScript / JavaScript | Dart | **RN gana:** Reutilización de talento y lógica de negocio existente en Kiubit. |
| **Rendimiento UI** | Nativo (Fabric) | Motor Skia | **Empate técnico:** Para mapas, ambos usan SDKs nativos. Flutter gana ligeramente en animaciones complejas, pero RN es suficiente para UI transaccional. |
| **Ecosistema Mapas** | react-native-maps (Maduro) | google\_maps\_flutter | **RN gana:** Mayor madurez en la comunidad para integración de mapas complejos y clustering.5 |
| **Tamaño App** | Moderado (con Hermes) | Grande | **RN gana:** Crucial para mototaxistas con almacenamiento limitado en dispositivos de gama baja. |

#### **2.1.2 El Rol de Expo en el Desarrollo Moderno**

Históricamente, los desarrolladores "expertos" evitaban Expo por sus limitaciones con módulos nativos. Sin embargo, en 2025, la recomendación estándar es utilizar **Expo con "Prebuild" (Continuous Native Generation)**. Esto permite a Kiubit Labs mantenerse en el "Managed Workflow" para la mayor parte del desarrollo, pero generar automáticamente las carpetas /android e /ios cuando se necesiten librerías nativas específicas (como pagos o geolocalización en segundo plano).6

* **Expo Dev Client:** Permite crear una versión de desarrollo personalizada que incluye todas las librerías nativas necesarias, manteniendo la experiencia de desarrollo (DX) de recarga rápida y depuración.8  
* **OTA Updates (EAS Update):** Una ventaja crítica sobre Flutter. Permite enviar correcciones de errores de JavaScript (ej. lógica de validación de precios o correcciones visuales) directamente a los dispositivos de los usuarios sin pasar por la revisión de Google Play Store, lo cual es vital para operaciones críticas en tiempo real.9

### **2.2 Desafíos en Dispositivos de Gama Baja (El "Factor Mototaxi")**

El parque automotor de mototaxis en distritos como San Juan de Lurigancho o Villa El Salvador utiliza mayoritariamente dispositivos Android de gama entrada (ej. Samsung A03, Xiaomi Redmi 9A) con procesadores limitados y 2GB-3GB de RAM. React Native, al correr un motor de JavaScript (Hermes), compite por recursos de CPU con el sistema operativo y el renderizado del mapa.

**Estrategias de Mitigación Obligatorias:**

1. **Motor Hermes:** Debe estar habilitado por defecto. Reduce el tiempo de inicio de la app (TTI) y el consumo de memoria significativamente al precompilar el bytecode de JS.10  
2. **Memoización Agresiva:** Uso estricto de React.memo, useMemo y useCallback para evitar re-renderizados innecesarios, especialmente en componentes que escuchan cambios de ubicación en tiempo real. Un re-renderizado de todo el árbol de componentes cada vez que el conductor se mueve 5 metros congelará la interfaz.11  
3. **Listas Optimizadas:** Para el historial de viajes o listas de ofertas, usar FlashList (de Shopify) en lugar de FlatList estándar, ya que ofrece un rendimiento de reciclaje de vistas muy superior en Android.10

## ---

**3\. Arquitectura de Geolocalización y Mapas**

El corazón de "Pisa" es el mapa. Una mala elección aquí drena la batería del conductor y dispara los costos operativos.

### **3.1 Google Maps vs. Mapbox: Análisis de Costos 2025**

Google ha anunciado cambios significativos en la estructura de precios de Google Maps Platform a partir del 1 de marzo de 2025, eliminando el crédito mensual fijo de $200 USD y reemplazándolo por tiers gratuitos por servicio, lo que introduce volatilidad en la facturación para startups.12

| Servicio | Google Maps (Post-Marzo 2025\) | Mapbox (Mobile SDK) | Análisis para Pisa |
| :---- | :---- | :---- | :---- |
| **Modelo de Precio** | Por Carga de Mapa / Solicitud | **Usuarios Activos Mensuales (MAU)** | **Mapbox es más predecible.** En apps de conductores, un usuario genera miles de "cargas" o visualizaciones. Pagar por MAU es mucho más barato que por carga dinámica. |
| **Costo Base** | \~7.00 USD por 1,000 cargas (Dynamic Maps) | Gratuito hasta 25k MAUs. Luego \~$0.04 \- $0.06/usuario.14 | Google penaliza el uso intensivo por usuario único (el conductor). |
| **Rendimiento** | Pesado en gama baja (react-native-maps) | **Vector Tiles Nativos (GL)** muy eficientes en GPU. | Mapbox ofrece mejor FPS en dispositivos lentos.16 |
| **Geocoding** | Costoso ($5.00/1,000 reqs) | Incluido en tiers generosos o pago por uso más bajo. |  |

**Recomendación:** Para el MVP, react-native-maps con Google Maps es aceptable por la facilidad de integración y documentación. Sin embargo, la arquitectura debe abstraer el componente de mapa (\<MapWrapper /\>) para permitir una migración rápida a Mapbox (rnmapbox) tan pronto como la base de usuarios crezca o si el rendimiento en pruebas de campo con dispositivos reales (gama baja) es insatisfactorio. Para la **navegación turn-by-turn**, se debe derivar al usuario a Waze o Google Maps externo mediante Linking.openURL para ahorrar costos de API de navegación dentro de la app.18

### **3.2 Optimización de Geolocalización en Segundo Plano**

El rastreo en segundo plano es el mayor consumidor de batería. React Native por sí solo no puede manejar esto eficientemente porque el hilo de JS se suspende cuando la app pasa a segundo plano.

**Solución Técnica:** Implementar **react-native-background-geolocation** (TransistorSoft). Aunque requiere licencia comercial para Android (aprox. $300 USD pago único o suscripción), es la inversión más crítica para una app de transporte.

* **Motion Activity Recognition:** El plugin utiliza el acelerómetro y giroscopio nativos para detectar si el mototaxi está detenido. Si no hay movimiento, apaga el GPS automáticamente, ahorrando batería masivamente. Al detectar movimiento, reactiva el GPS.19  
* **Http Posting Nativo:** Configurar el plugin para que envíe los paquetes de ubicación directamente al backend (o Cloud Function) mediante código nativo Android, sin despertar el hilo de JavaScript de React Native. Esto reduce el uso de CPU y memoria, evitando que el sistema operativo "mate" la app por consumo excesivo.20  
* **Integración con Expo:** Se debe usar el Config Plugin oficial de TransistorSoft en app.json para inyectar los permisos ACCESS\_BACKGROUND\_LOCATION y FOREGROUND\_SERVICE en el manifiesto de Android durante el Prebuild.21

## ---

**4\. Plan de Optimización de Firebase: Costos y Tiempo Real**

Firebase es excelente para prototipado ("Speed to Market"), pero su modelo de costos basado en lecturas/escrituras (Firestore) puede llevar a la quiebra a una startup de transporte si se implementa ingenuamente.

### **4.1 El Problema de la Escalabilidad en Firestore**

Si tenemos 1,000 mototaxistas activos actualizando su ubicación cada 5 segundos:

* 12 actualizaciones/minuto \* 60 minutos \* 8 horas \= 5,760 escrituras por conductor al día.  
* 1,000 conductores \= **5.76 millones de escrituras diarias**.  
* A un costo de $0.18 por 100k escrituras en Firestore, esto costaría \~$10.36 USD diarios solo en escrituras de GPS, sin contar las lecturas de los pasajeros (que se multiplican exponencialmente: 1 conductor es leído por 10 pasajeros cercanos).22

### **4.2 Arquitectura Híbrida: RTDB \+ Firestore**

La solución es utilizar **Firebase Realtime Database (RTDB)** para los datos efímeros (ubicación) y **Firestore** para los datos persistentes y estructurados (perfiles, historial, transacciones).

#### **4.2.1 Implementación de RTDB para "Stream" de Ubicación**

RTDB cobra por **Ancho de Banda (GB descargado)**, no por cantidad de operaciones.23 Un paquete de latitud/longitud es minúsculo (aprox. 50 bytes).

* **Estructura RTDB:**  
  JSON  
  {  
    "drivers\_location": {  
      "driver\_ID\_1": { "l": \[lat, lng\], "g": "geohash", "bearing": 120, "status": "libre" },  
      "driver\_ID\_2": { "l": \[lat, lng\], "g": "geohash", "bearing": 45, "status": "ocupado" }  
    }  
  }

* Esta arquitectura reduce los costos en un 90-95% comparado con Firestore para el caso de uso de rastreo en vivo.22

### **4.3 Geo-Consultas y Geohashing (GeoFire)**

Para que un pasajero vea "mototaxis cercanos", no puede descargar la ubicación de los 1,000 conductores en Lima. Se debe usar **Geohashing**.

* **Lógica de Geohash:** Convierte coordenadas (lat/lon) en una cadena alfanumérica (ej. 6mc5). Los conductores y pasajeros en la misma área comparten los mismos prefijos de caracteres.  
* **Implementación Técnica:**  
  1. El conductor calcula su geohash (librería ngeohash) al moverse y actualiza su nodo en RTDB.  
  2. El pasajero calcula su propio geohash y consulta a RTDB filtrando por el prefijo (ej. todos los conductores cuyo geohash empiece por 6mc5).  
  3. Se utiliza la librería geofire-common para calcular los "vecinos" del geohash actual (para evitar problemas en los bordes de las zonas).26  
* **Optimización de Consultas:** Firestore permite consultas de desigualdad en múltiples campos de forma limitada. Por ello, la consulta de proximidad se hace en RTDB para obtener los IDs de los conductores cercanos, y luego se hace una sola lectura ("fetch") a Firestore para obtener los detalles del perfil (Foto, Nombre, Placa) de esos IDs específicos.27

### **4.4 Cloud Functions: Evitando los "Triggers" Costosos**

Nunca se debe activar una Cloud Function (onWrite o onUpdate) por cada cambio de ubicación GPS. Esto generaría millones de invocaciones, superando la capa gratuita y generando costos masivos de cómputo.29

* **Estrategia:** La lógica de asignación o notificación debe ser activada por **eventos de estado**, no de ubicación. Ejemplo: Solo disparar una función cuando el estado del conductor cambia de "Libre" a "En Negociación".

## ---

**5\. Revisión de Experiencia de Usuario (UX) y Análisis de Brechas**

La lista de pantallas proporcionada (Bienvenida, Auth, Mapa, Negociación) es insuficiente para un producto viable mínimo (MVP) robusto en el mercado peruano. Se han identificado faltantes críticos relacionados con la confianza, la gestión de ingresos y la seguridad.

### **5.1 Pantallas Faltantes y Flujos Críticos**

#### **5.1.1 Flujo de Onboarding y Verificación Documentaria ("Trust Layer")**

Antes de llegar al mapa, el conductor debe pasar un filtro de seguridad estricto. La informalidad es el mayor dolor del pasajero.

* **Pantalla de Carga de Documentos:**  
  * **DNI:** Captura anverso y reverso.  
  * **Licencia de Conducir:** Validación visual de la categoría B-IIc (específica para vehículos menores L5).31  
  * **SOAT:** Campo específico para ingresar el número de póliza o placa para validación API (ver sección Legal).  
  * **Tarjeta de Propiedad y Revisión Técnica.**  
  * **Fotos del Vehículo:** Frontal (placa visible), Lateral (para ver si tiene puertas/protección climática) e Interior.  
* **Pantalla de Estado de Verificación:** "Tus documentos están siendo revisados. Tiempo estimado: 24h".

#### **5.1.2 Billetera del Conductor y "Recargas"**

El conductor necesita saber cuánto ha ganado y cómo pagar la comisión a Pisa.

* **Dashboard de Ganancias:** Gráfico de ingresos diarios/semanales.  
* **Pantalla de "Mi Deuda/Saldo":** Dado que el pago del viaje es mayoritariamente en efectivo directo al conductor, el conductor acumula una "deuda" de comisión con la plataforma.  
* **Pantalla de Recarga de Saldo:** Interfaz para pagar la deuda a Pisa. Debe incluir opciones para generar códigos de pago (PagoEfectivo) o instrucciones para Yapear a la cuenta corporativa.32

#### **5.1.3 Interfaz de Negociación (Modelo InDrive/Yango)**

La pantalla de negociación no puede ser un simple campo de texto. Debe estar optimizada para la velocidad.

* Vista Conductor: Al recibir una oferta de S/ 4.00, debe tener botones de reacción rápida:  
  \*  
  * (+ S/ 1.00)  
  * (+ S/ 2.00)  
  * *Insight:* Los incrementos deben ser en montos enteros o de 0.50 céntimos, no porcentajes.34  
* **Vista Pasajero:** Lista de ofertas recibidas mostrando claramente:  
  * Precio.  
  * **Modelo de Mototaxi y Foto:** El pasajero peruano discrimina mucho por la calidad del vehículo (ej. "Torito" Bajaj vs. moto lineal adaptada).  
  * Tiempo de llegada.

#### **5.1.4 Funciones de Seguridad (SOS)**

* **Botón de Pánico:** Accesible durante todo el viaje.  
* **Compartir Viaje:** Generación de un enlace web público para que familiares rastreen la mototaxi en tiempo real sin tener la app instalada.36

## ---

**6\. Modelo de Negocio y Monetización para Mototaxis en Perú**

El mercado de mototaxis es de "ticket bajo" (S/ 2.00 a S/ 5.00 promedio). Un modelo de comisión tradicional del 20-25% (como Uber) falla por dos razones:

1. La micro-transacción hace que el fee sea muy pequeño (céntimos) y difícil de recaudar en efectivo.  
2. El conductor no bancarizado no tiene tarjeta de crédito para cobros automáticos.37

### **6.1 Propuesta: Modelo de Suscripción "Pre-pago" (SaaS para Conductores)**

En lugar de comisionar por viaje, se cobra por el **derecho a usar la plataforma** por tiempo determinado. Esto se asemeja al modelo de "alquiler de la guardia" que ya conocen.

| Plan | Descripción | Precio Sugerido (PEN) | Ventaja |
| :---- | :---- | :---- | :---- |
| **Pase Diario** | Acceso ilimitado por 24 horas | S/ 3.00 \- S/ 5.00 | Ideal para conductores eventuales o de fin de semana. |
| **Pase Semanal** | Acceso por 7 días | S/ 15.00 \- S/ 20.00 | Descuento por volumen, asegura liquidez a Pisa. |
| **Freemium** | "Bono de Bienvenida" | 7 días gratis | Reduce la barrera de entrada para nuevos registros.38 |

**Mecánica de Cobro:** El conductor "recarga" su saldo en la app (vía agentes físicos o Yape). La app descuenta el costo del pase diario automáticamente al primer viaje del día. Si el saldo llega a cero, la app bloquea la recepción de nuevos pedidos hasta que recargue.

### **6.2 Dinámica de Precios (Negociación)**

Adoptar el modelo de **Oferta y Contraoferta** (tipo InDrive) es esencial.

* **Empoderamiento:** El conductor siente control sobre su tarifa, eliminando la fricción de sentir que el algoritmo "le roba".  
* **Adaptabilidad:** Permite que el precio se ajuste naturalmente a factores que un algoritmo no ve (ej. "esa calle es trocha", "es subida muy empinada", "es zona peligrosa de noche").40

## ---

**7\. Infraestructura de Pagos y Fintech (Integración Yape/Plin)**

El mayor desafío técnico-comercial en Perú es la integración de pagos digitales. Yape (BCP) y Plin (Interbank/BBVA) dominan, pero no ofrecen APIs públicas abiertas ("Open Banking") accesibles para startups en etapa temprana de manera sencilla y económica.42

### **7.1 Estrategia de "Recaudación" (Driver \-\> Pisa)**

Para cobrar la suscripción a los conductores:

1. **Integración con Pasarelas de Recaudo (PagoEfectivo / SafetyPay):** Estas generan un código CIP. El conductor va a cualquier Agente BCP/Kasnet (hay uno en cada esquina) y paga en efectivo. La pasarela notifica a Pisa vía Webhook y el saldo se actualiza automáticamente.44  
2. **Recarga Asistida por Yape:**  
   * La app muestra el QR de "Yape Empresa" de Pisa.  
   * El conductor yapea y sube el número de operación o captura de pantalla.  
   * Un bot (o panel administrativo manual en etapa temprana) valida y abona el saldo.

### **7.2 Estrategia de Pagos P2P (Pasajero \-\> Conductor)**

La app debe facilitar, no intermediar, el pago para evitar retenciones tributarias complejas inicialmente.

* **QR en Pantalla:** El conductor sube su QR de Yape/Plin a su perfil en Pisa.  
* Al finalizar el viaje, el pasajero selecciona "Pagar con Yape". La app Pisa muestra el QR del conductor en la pantalla del pasajero para que este lo escanee o copie el número.  
* **Validación (El problema de la confirmación):** Dado que Pisa no intermedia el dinero, la app depende de que el conductor marque "Pago Recibido".  
  * *Solución "Grey Hat" (Android):* Desarrollar un **Servicio de Escucha de Notificaciones** (NotificationListenerService) en la app del conductor. Cuando llega la notificación push de Yape ("Juan te envió S/ 5.00"), la app Pisa lee el contenido, verifica el monto y cierra el viaje automáticamente.  
  * *Advertencia:* Esto requiere permisos sensibles en Android y es susceptible a cambios en el texto de las notificaciones de Yape.46

## ---

**8\. Marco Legal y Cumplimiento Regulatorio (Perú)**

La operación de mototaxis está regulada por la Ley de Transporte Público Especial de Pasajeros en Vehículos Menores y decretos recientes del MTC (Ministerio de Transportes y Comunicaciones).

### **8.1 Validación de SOAT y Licencias**

Para evitar responsabilidad solidaria en accidentes, Pisa debe validar la documentación.

* **API SOAT:** Existen servicios (oficiales de APESEG y scrapers de terceros como docs.json.pe) que permiten consultar la vigencia del SOAT ingresando la placa. Esto debe ser un paso bloqueante en el registro.48  
* **Licencia B-IIc:** La validación se realiza en el portal del MTC (licencias.mtc.gob.pe). Al no haber API pública oficial documentada, se recomienda un proceso de revisión manual (Backoffice) donde un operador humano verifica los datos contra el portal web antes de activar al conductor.50

### **8.2 Normativa Municipal y Geofencing**

Los permisos de operación de mototaxis son **distritales**. Un mototaxi con permiso en Comas puede ser multado e internado en el depósito si opera en Los Olivos.

* **Implementación Técnica:** Usar polígonos GeoJSON en la app. Si el conductor cruza la frontera de su distrito autorizado (detectado por GPS), la app debe emitir una alerta visual y auditiva: "Estás saliendo de tu zona autorizada. Riesgo de multa".52

## ---

**9\. Plan de Optimización para Dispositivos "Low-End"**

Dado que el target son dispositivos Android de gama baja, se deben aplicar optimizaciones agresivas en React Native:

1. **Imágenes WebP:** Convertir todas las fotos de perfil y vehículos a formato WebP con compresión al 70%. Esto reduce el uso de memoria y ancho de banda.  
2. **Lazy Loading de Mapas:** No cargar el componente de mapa hasta que sea estrictamente necesario. En pantallas de "Lista de Ofertas", mostrar solo texto y fotos, evitando renderizar el mapa en segundo plano.  
3. **Reducción de Paquetes JS:** Configurar Metro Bundler para dividir el código (Code Splitting). Usar React.lazy y Suspense para cargar módulos pesados (como la librería de gráficos de ganancias) solo cuando el usuario entra a esa pantalla.  
4. **Gestión de Memoria en Android:** Configurar android:largeHeap="true" en el AndroidManifest.xml para dar un poco más de margen de maniobra al recolector de basura (GC) en dispositivos con RAM limitada, aunque la prioridad debe ser no tener fugas de memoria.

## ---

**10\. Conclusiones y Hoja de Ruta**

El desarrollo de "Pisa" es viable tecnológicamente con **React Native y Expo**, siempre y cuando se adopte una arquitectura disciplinada que priorice el rendimiento del "hilo JS" y se implemente un backend híbrido en Firebase (RTDB \+ Firestore) para controlar los costos. El modelo de negocio debe evitar las comisiones porcentuales y centrarse en la **Suscripción/Recarga**, integrándose con la realidad del efectivo y las billeteras digitales (Yape/Plin) mediante mecanismos ingeniosos de validación.

**Pasos Inmediatos Sugeridos:**

1. **Prototipado del "Listener" de Notificaciones Android** para validar la viabilidad técnica de la confirmación automática de pagos Yape.  
2. **Benchmarking de Mapas:** Crear una app "Hello World" con react-native-maps y probarla específicamente en un dispositivo Samsung A10 o similar para establecer la línea base de rendimiento.  
3. **Desarrollo del Backoffice de Validación:** Antes de lanzar la app, construir el panel web (React Admin) para que el equipo de operaciones pueda aprobar licencias y SOATs rápidamente.

