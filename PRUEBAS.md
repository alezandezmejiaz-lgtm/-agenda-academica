# Registro de pruebas

Registrar fecha, dispositivo, pasos, resultado real y capturas después de configurar Firebase. No incluir contraseñas.

| Prueba | Esperado | Resultado real |
|---|---|---|
| Compilación web `npm run build` | Compila | Aprobada en este entorno también después de integrar la configuración Firebase; no verifica conexión, reglas ni Android. |
| Compilación Android `assembleDebug` | Genera APK | Aprobada con JBR 21.0.11 y Gradle 8.11.1; con Java 25 había fallado por incompatibilidad. Gradle advirtió de una ubicación duplicada de SDK 35. No demuestra funcionamiento en dispositivo. |
| Pantalla de inicio en emulador API 37 | Mostrar correo, contraseña y botón | Antes faltaban los controles Ionic; tras corregir su inicialización, se observan los tres. Captura: `evidencias/inicio-sesion-emulador.png`. No prueba autenticación. |
| Cuenta A crea tarea | Se ve en su lista | Pendiente: configuración de cuentas y servicios no verificada |
| Cuenta B consulta o modifica ID de A directamente | Permiso denegado por reglas | Pendiente |
| Título vacío o espacios | Mensaje claro; no se guarda | Pendiente de prueba funcional |
| Modo avión con sesión iniciada | Aviso, guardar y ver pendiente | Pendiente en dispositivo |
| Reconexión | Cambios sincronizados | Pendiente en dispositivo |
| Cerrar y abrir | Tareas y cambios pendientes persisten | Pendiente en dispositivo |
| Completar, editar y eliminar | Cambios correctos; confirmar eliminación | Pendiente |

Para la prueba B, intente leer y escribir directamente la ruta de A desde una sesión B; comprobar solo que la lista esté vacía no demuestra la seguridad. Documente fallos y correcciones y añada capturas reales.

Comprobación inicial del entorno: `adb devices -l` no mostró dispositivos ni emuladores. El usuario informa que Authentication, Firestore y reglas están configurados; aún no se ha verificado su funcionamiento. No hay capturas funcionales disponibles.
