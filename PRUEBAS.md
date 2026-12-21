# Registro de pruebas

Registrar fecha, dispositivo, pasos, resultado real y capturas después de configurar Firebase. No incluir contraseñas.

| Prueba | Esperado | Resultado real |
|---|---|---|
| Compilación web `npm run build` | Compila | Aprobada en este entorno también después de integrar la configuración Firebase; no verifica conexión, reglas ni Android. |
| Compilación Android `assembleDebug` | Genera APK | Falló: Java de Android Studio produce class version 69, incompatible con Gradle 8.11.1. Usar JDK 17/21 y repetir. |
| Cuenta A crea tarea | Se ve en su lista | Pendiente: configuración de cuentas y servicios no verificada |
| Cuenta B consulta o modifica ID de A directamente | Permiso denegado por reglas | Pendiente |
| Título vacío o espacios | Mensaje claro; no se guarda | Pendiente de prueba funcional |
| Modo avión con sesión iniciada | Aviso, guardar y ver pendiente | Pendiente en dispositivo |
| Reconexión | Cambios sincronizados | Pendiente en dispositivo |
| Cerrar y abrir | Tareas y cambios pendientes persisten | Pendiente en dispositivo |
| Completar, editar y eliminar | Cambios correctos; confirmar eliminación | Pendiente |

Para la prueba B, intente leer y escribir directamente la ruta de A desde una sesión B; comprobar solo que la lista esté vacía no demuestra la seguridad. Documente fallos y correcciones y añada capturas reales.

Comprobación del entorno 21-12-2026: `adb devices -l` no mostró dispositivos ni emuladores. Posteriormente se incorporó la configuración pública del proyecto Firebase, pero no se han ejecutado pruebas de autenticación ni de Firestore ni verificado el despliegue de reglas. No hay capturas funcionales disponibles.
