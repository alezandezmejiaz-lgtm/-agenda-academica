# Registro de pruebas

Registrar fecha, dispositivo, pasos, resultado real y capturas después de configurar Firebase. No incluir contraseñas.

| Prueba | Esperado | Resultado real |
|---|---|---|
| Compilación web `npm run build` | Compila | Aprobada en este entorno también después de integrar la configuración Firebase; no verifica conexión, reglas ni Android. |
| Compilación Android `assembleDebug` | Genera APK | Aprobada con JBR 21.0.11 y Gradle 8.11.1; con Java 25 había fallado por incompatibilidad. Gradle advirtió de una ubicación duplicada de SDK 35. No demuestra funcionamiento en dispositivo. |
| Pantalla de inicio en emulador API 37 | Mostrar correo, contraseña y botón | Antes faltaban los controles Ionic; tras corregir su inicialización, se observan los tres. Captura: `evidencias/inicio-sesion-emulador.png`. No prueba autenticación. |
| Autenticación y CRUD con cuentas A y B | Iniciar sesión, crear, consultar, editar, completar y eliminar con confirmación | El usuario informa que ejecutó y aprobó manualmente estas operaciones en Android con ambas cuentas. Sus capturas `evidencias/usuario-01-acceso.png` a `evidencias/usuario-07-lista-final.png` muestran el flujo de la cuenta A; no son capturas de B ni verifican de forma independiente cada operación. |
| Persistencia real en Firestore | La tarea figura en el servidor | Al reconectar, desapareció «Pendiente de sincronización». El 21-12-2026 se consultó directamente el documento con la sesión A por la API REST de Firestore: HTTP 200 y campos esperados. Evidencias: `evidencias/tarea-sincronizada.png` y `evidencias/lectura-firestore.md`; no es una captura de la consola. |
| Aislamiento entre A y B | Cada cuenta ve solo sus tareas | Tras crear y sincronizar una tarea con A, se inició sesión con B en el mismo emulador: su listado estaba vacío y no mostró la tarea de A. Capturas: `evidencias/tarea-sincronizada.png` y `evidencias/listado-cuenta-b.png`. Esto no prueba por sí solo las reglas. |
| Acceso directo de B a datos de A | Permiso denegado por reglas | En la sesión B del WebView del emulador, la API REST Firestore respondió HTTP 200 al listar tareas propias y HTTP 403 `PERMISSION_DENIED` al leer, modificar y eliminar la tarea de prueba de A, así como al intentar crear otro documento en la ruta de A. Se usó la sesión existente sin registrar credenciales ni tokens. |
| Título vacío | Mensaje claro; no se guarda | En emulador API 37 con cuenta A, se seleccionó fecha 21-12-2026 y se pulsó Guardar con título vacío: permaneció en el formulario y mostró «Indica un título de 1 a 120 caracteres y una fecha válida». Captura: `evidencias/titulo-vacio.png`. Espacios sin probar. |
| Modo avión con sesión iniciada | Aviso, guardar y ver pendiente | Con cuenta A y emulador API 37 se guardó «Prueba offline emulador» y apareció pendiente de sincronización (`evidencias/tarea-modo-avion.png`). Falló el aviso general inicialmente; tras integrar Capacitor Network, modo avión mostró el aviso (`evidencias/aviso-modo-avion.png`). |
| Reconexión | Cambios sincronizados | Al desactivar modo avión, el indicador de escritura pendiente desapareció y la tarea permaneció (`evidencias/tarea-sincronizada.png`). |
| Cerrar y abrir | Tareas y cambios pendientes persisten | Con modo avión y escritura pendiente, se ejecutó `am force-stop` y se abrió la aplicación: la sesión A y la tarea pendiente seguían visibles (`evidencias/tarea-tras-reapertura.png`). Posteriormente, con conexión y la tarea ya sincronizada, se grabó otra secuencia de inicio, cierre forzado y reapertura: `evidencias/reapertura-agenda.mp4`. El cierre forzado se ejecutó mediante ADB, no es visible como comando en el vídeo. |

Las solicitudes directas se hicieron mediante Firestore REST desde el WebView autenticado como B; el estado HTTP se recogió sin imprimir el token. La tarea de prueba de A se conserva para posteriores comprobaciones o eliminación por su propietario.

El usuario informa que Authentication, Firestore y reglas están configurados. Sus capturas muestran el flujo de la cuenta A; el resultado equivalente para B fue informado por el usuario. Los archivos de `evidencias/recortes/` son recortes superiores de las capturas originales para mejorar su legibilidad en la presentación.

## Contraste con el documento de la actividad
- Problema y servicio (20 %): justificación y responsabilidades documentadas en README y presentación.
- Modelo (20 %): colección, identificador, propietario, título, estado y fecha documentados; bocetos de las tres pantallas en la presentación.
- CRUD (30 %): implementado; autenticación y CRUD de ambas cuentas informados como probados manualmente por el usuario; hay capturas del flujo A, no del flujo B.
- Seguridad y conectividad (20 %): solicitudes directas de B denegadas; modo avión, reapertura y reconexión comprobados en un emulador. La tarea se consultó también directamente en Firestore mediante su API REST; no se obtuvo una captura de la consola.
- Evidencias y reflexión (10 %): capturas y resultados registrados y respuestas documentadas. La exposición en clase y la calificación corresponden al docente; no se puede garantizar un porcentaje de evaluación.
