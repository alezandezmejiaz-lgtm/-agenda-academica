# Registro de pruebas

Registrar fecha, dispositivo, pasos, resultado real y capturas después de configurar Firebase. No incluir contraseñas.

| Prueba | Esperado | Resultado real |
|---|---|---|
| Compilación web `npm run build` | Compila | Aprobada en este entorno también después de integrar la configuración Firebase; no verifica conexión, reglas ni Android. |
| Compilación Android `assembleDebug` | Genera APK | Aprobada con JBR 21.0.11 y Gradle 8.11.1; con Java 25 había fallado por incompatibilidad. Gradle advirtió de una ubicación duplicada de SDK 35. No demuestra funcionamiento en dispositivo. |
| Pantalla de inicio en emulador API 37 | Mostrar correo, contraseña y botón | Antes faltaban los controles Ionic; tras corregir su inicialización, se observan los tres. Captura: `evidencias/inicio-sesion-emulador.png`. No prueba autenticación. |
| Autenticación y CRUD con cuentas A y B | Iniciar sesión, crear, consultar, editar, completar y eliminar con confirmación | El usuario informa que ejecutó y aprobó manualmente estas operaciones en Android con ambas cuentas. No se dispone de capturas de estas pruebas ni de verificación independiente en esta sesión. |
| Persistencia real en Firestore | La tarea figura en el servidor | Pendiente de comprobación independiente; el listado por sí solo puede proceder de la caché. |
| Aislamiento entre A y B | Cada cuenta ve solo sus tareas | Pendiente de prueba específica. |
| Cuenta B consulta o modifica ID de A directamente | Permiso denegado por reglas | Pendiente |
| Título vacío | Mensaje claro; no se guarda | En emulador API 37 con cuenta A, se seleccionó fecha 21-12-2026 y se pulsó Guardar con título vacío: permaneció en el formulario y mostró «Indica un título de 1 a 120 caracteres y una fecha válida». Captura: `evidencias/titulo-vacio.png`. Espacios sin probar. |
| Modo avión con sesión iniciada | Aviso, guardar y ver pendiente | Pendiente en dispositivo |
| Reconexión | Cambios sincronizados | Pendiente en dispositivo |
| Cerrar y abrir | Tareas y cambios pendientes persisten | Pendiente en dispositivo |

Para la prueba B, intente leer y escribir directamente la ruta de A desde una sesión B; comprobar solo que la lista esté vacía no demuestra la seguridad. Documente fallos y correcciones y añada capturas reales.

El usuario informa que Authentication, Firestore y reglas están configurados. La única captura disponible es la pantalla de acceso; no demuestra autenticación ni CRUD.
