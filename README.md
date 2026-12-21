# Agenda académica en la nube

Aplicación independiente Ionic + Angular + Capacitor, configurada para el proyecto Firebase `agenda-academica-11313`. Se observaron sesiones autenticadas y respuestas reales de Firestore; no se han activado servicios de pago desde este entorno.

## Preparación Firebase
1. Verifique el plan y los límites gratuitos del proyecto Firebase, sin habilitar facturación. Los límites gratuitos no garantizan disponibilidad ilimitada.
2. La configuración pública de la aplicación **web** está en `src/app/firebase.config.ts`. No incluya claves de servicio ni contraseñas en Git.
3. Active Authentication con correo y contraseña y cree dos usuarios de prueba en la consola. Cree Firestore y publique el contenido de `firestore.rules` desde la consola antes de utilizar datos reales.
4. Verifique la configuración y las reglas con las pruebas en `PRUEBAS.md`. Las reglas restringen `users/{uid}/tasks/{id}` al UID autenticado y validan los campos.

## Ejecutar
```powershell
npm ci
npm start
npm run build
npx cap sync android
```
Abra `android` en Android Studio. Use un JDK compatible con Gradle 8.11.1 y Android Gradle Plugin (por ejemplo JDK 17 o 21) y el SDK Android correspondiente. La configuración de Capacitor usa `com.luisdelgado.agendaacademica`. Compile y pruebe en un emulador o teléfono.

En este equipo se compiló con JBR 21 sin cambiar Java global. Desde PowerShell, en `android`, ajuste `JAVA_HOME` solo para la sesión y ejecute Gradle:
```powershell
$env:JAVA_HOME = "$env:USERPROFILE\.jdks\jbr-21.0.11"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
.\gradlew.bat assembleDebug
```
El SDK informó de una ubicación duplicada para la plataforma 35; revise esa instalación antes de modificar o eliminar componentes compartidos.

## Datos y conectividad
La ruta `users/{uid}/tasks/{id}` contiene `owner`, `title`, `completed`, `dueDate` (AAAA-MM-DD). Firestore usa caché persistente IndexedDB y cola de escrituras; los cambios pendientes se indican en el listado. Capacitor Network informa el estado de la red, no garantiza la disponibilidad del servidor. La sesión debe haberse iniciado antes de perder conexión. Las operaciones rechazadas por el servidor producen un error al sincronizar. La caché puede permanecer en el dispositivo tras cerrar sesión: use solo dispositivos de confianza.

## Diseño y reflexión
- La nube permite recuperar datos en varios dispositivos; se necesitan autenticación y base de datos. Firestore es NoSQL, apropiado para documentos de tareas por usuario y caché sincronizable. Reglas, protección de cuentas, cuotas, privacidad y mantenimiento siguen siendo responsabilidad del desarrollador.
- Autenticación identifica; autorización decide qué datos puede usar cada identidad. El acceso se controla en reglas, no solo en la interfaz.
- En cambios concurrentes del mismo campo Firestore aplica la última escritura recibida; se debe evaluar control de versiones si importa preservar conflictos.
- Listeners duplicados, recargas frecuentes y guardar cada pulsación generan operaciones innecesarias. Antes de publicar: probar reglas y dispositivos, accesibilidad, errores de caché, recuperación, cuotas y dependencias.
- Boceto: acceso con correo/contraseña; lista con estado y acciones; formulario de título y fecha.

## Estado
Compilaciones web y APK debug comprobadas. El usuario informa que probó autenticación y CRUD con ambas cuentas en Android. Se verificaron en el emulador la escritura sin conexión, persistencia tras cierre y confirmación de sincronización; lectura, creación, modificación y eliminación directas de B en la ruta de A fueron denegadas. Revise los límites y evidencias en `PRUEBAS.md`. El indicador de red no garantiza conectividad con Firestore. `npm install` informó vulnerabilidades; revise `npm audit` antes de publicar.

La reapertura de la tarea sincronizada se grabó en `evidencias/reapertura-agenda.mp4`; el cierre forzado se ejecutó mediante ADB y no se muestra como comando en el vídeo. Una lectura directa mediante la API REST confirmó la tarea en Firestore; no se obtuvo una captura de la consola. La exposición en clase está pendiente del equipo.
