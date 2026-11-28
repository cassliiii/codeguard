Versión: 1.0 — Fecha: 2026-11-28

# OWASP Top 10:2025 aplicado a revisión de código

Fuente: OWASP Top 10:2025 (https://owasp.org/Top10/2025/). Lista de categorías de riesgo en aplicaciones web. Es un documento de concientización, no un checklist de pruebas: úsalo para clasificar hallazgos, no para inventarlos. Cada hallazgo debe apoyarse en una línea de código real.

Cómo citar: usa el identificador, por ejemplo "OWASP A05:2025".

## Categorías y qué buscar en el código

| ID | Categoría | Qué buscar en el código | CWE de referencia |
| --- | --- | --- | --- |
| A01:2025 | Broken Access Control (incluye SSRF) | Endpoints sin verificar permisos, acceso a recursos por ID sin comprobar dueño, rutas administrativas sin protección, peticiones del servidor a URLs controladas por el usuario | CWE-862, CWE-918 |
| A02:2025 | Security Misconfiguration | Modo debug activo, credenciales por defecto, CORS abierto a todo, cabeceras de seguridad ausentes, permisos excesivos en configuración | CWE-16 |
| A03:2025 | Software Supply Chain Failures | Dependencias sin versión fija, paquetes inexistentes o con nombre sospechoso, instalación desde fuentes no oficiales, ausencia de archivo de bloqueo (lockfile), pipelines que ejecutan código sin verificar | CWE-1104 |
| A04:2025 | Cryptographic Failures | Algoritmos débiles (MD5, SHA1 para contraseñas, DES), claves fijas en el código, ausencia de cifrado en tránsito o reposo para datos sensibles, aleatoriedad no segura para tokens | CWE-327 |
| A05:2025 | Injection | Consultas SQL armadas con concatenación, comandos del sistema con entradas del usuario, salida HTML sin escapar, plantillas con datos sin sanear | CWE-89, CWE-78, CWE-79 |
| A06:2025 | Insecure Design | Falta de límites (intentos, tamaño, frecuencia), flujos de negocio sin validaciones, confianza ciega en el cliente. Solo se reporta con evidencia concreta en código, no como opinión general | CWE-840 |
| A07:2025 | Authentication Failures | Contraseñas en texto plano, sesiones sin expiración, tokens predecibles, ausencia de límite de intentos de inicio de sesión | CWE-287 |
| A08:2025 | Software or Data Integrity Failures | Deserialización de datos no confiables, actualizaciones sin verificar firma, scripts externos sin verificación de integridad | CWE-502 |
| A09:2025 | Security Logging and Alerting Failures | Eventos de seguridad sin registrar, secretos o datos personales escritos en logs, ausencia de alertas ante fallos repetidos | CWE-532 |
| A10:2025 | Mishandling of Exceptional Conditions | Excepciones tragadas sin tratamiento, fallos que dejan el sistema abierto (fail open), mensajes de error que revelan detalles internos, recursos sin liberar tras un error, valores nulos sin comprobar | CWE-703, CWE-209, CWE-476 |

## Otros CWE frecuentes en revisión de código

| CWE | Descripción | Ejemplo |
| --- | --- | --- |
| CWE-798 | Credenciales o secretos escritos en el código | `password = "admin123"` o una API key en el repositorio |
| CWE-22 | Recorrido de rutas | Abrir un archivo con una ruta armada con datos del usuario |
| CWE-400 | Consumo descontrolado de recursos | Bucles o lecturas sin límite sobre entradas externas |
| CWE-367 | Condición de carrera entre comprobar y usar | Verificar que un archivo existe y luego abrirlo sin protección |

## Criterios de severidad

| Severidad | Criterio |
| --- | --- |
| Crítica | Explotable sin autenticación o expone secretos o datos sensibles; permite ejecución de código |
| Alta | Explotable con una cuenta común; fallo de autorización; inyección con alcance limitado |
| Media | Requiere condiciones especiales para explotarse o su impacto es acotado |
| Baja | Endurecimiento recomendado, sin vía de explotación clara |

## Reglas de uso

- Todo hallazgo de seguridad debe indicar categoría OWASP o CWE, archivo y línea.
- Si no hay una vía concreta de explotación visible en el código, baja la confianza y dilo.
- No copies secretos completos en el informe: muestra solo los primeros caracteres y recomienda rotarlos.
- La inyección de prompts en aplicaciones con IA es otro tema (OWASP LLM Top 10) y no está cubierta aquí.
- Antes de usar este archivo en un documento formal, verifica que siga siendo la versión vigente de OWASP.