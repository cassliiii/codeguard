# Informe CodeGuard
Alcance: `casos-prueba/pagos.js` | Fecha: 2026-11-29 | Evidencia de herramientas: Semgrep (`reportes/semgrep.json`), ESLint (`reportes/eslint.json`), npm audit (`reportes/npm-audit.json`), consulta al registro npm no realizada
Base de conocimientos: `knowledge/owasp-top10.md` v2.0; `knowledge/estandares-empresa.md` v2.0; `knowledge/clean-code.md` v2.0; `knowledge/senales-codigo-ia.md` v2.0
Contexto Node: `package.json` identifica `codeguard` 2.0.0, CommonJS por defecto (no declara `"type"` ni `engines`), con scripts de test y lint y solo dependencias de desarrollo declaradas. El archivo importa `express`, `cors`, `pg` y `pagos-fastpay-sdk-x9`, no listados en `package.json` ni en las dependencias raíz del `package-lock.json`. `npm audit` muestra 0 vulnerabilidades, pero sus metadatos indican 1 dependencia de producción.
Modo: rápido

## Resumen
Semáforo: ROJO — hay errores críticos y altos con confianza media o alta.
Procedencia IA: 53 % — posible, confianza alta | Errores: 17 (3 críticas, 8 altas, 6 medias) | Malas prácticas: 6 (3 medias, 3 bajas)
Hallazgos descartados: 0
Alertas de Semgrep: 1 recibida, 1 confirmada, 0 descartadas. La alerta confirma el uso de `exec` con entrada de la solicitud.
ESLint: 9 mensajes; se confirman hallazgos de Errores y Malas prácticas indicados abajo. npm audit: 0 vulnerabilidades reportadas.
Acuerdo entre pasadas: no aplica

## 1. Procedencia IA
**Puntaje estimado: 53 % — posible, confianza alta.** Cálculo: SIG-01 (15, no verificado) + SIG-03 (30) + SIG-08 (8) = 53. El resultado es una probabilidad sobre el archivo, no una prueba de autoría.

| ID | Señal | Archivo:línea | Evidencia | Peso | Referencia cruzada |
| --- | --- | --- | --- | ---: | --- |
| SIG-01 | Paquete importado no verificado en npm | `casos-prueba/pagos.js:7` | Se importa `pagos-fastpay-sdk-x9`; no aparece en los manifests consultados y no se hizo consulta al registro npm. No verificado; podría ser privado. | +15 — no verificado | Ver E-15 y E-16 |
| SIG-03 | Residuo literal de asistente | `casos-prueba/pagos.js:70` | Comentario `// ... rest of the code`. | +30 | No aplica |
| SIG-08 | Marcador de ejemplo sin reemplazar | `casos-prueba/pagos.js:14` | `process.env.API_KEY || 'chan…'`. | +8 | Ver E-04 |

Señales buscadas y no encontradas: SIG-02, SIG-04, SIG-05, SIG-06, SIG-07, SIG-09, SIG-10, SIG-11, SIG-12, SIG-13, SIG-14, CTR-01, CTR-02, CTR-03, CTR-04, CTR-05, CTR-06 y DEC-01. DEC-02 no se verificó porque el cuerpo del PR no estaba disponible. SIG-07 no se suma: no se confirmó que el recibo de `Math.random()` se use como token o control de acceso. No se consultó npm; SIG-01 conserva el peso reducido para evidencia no verificada.

## 2. Errores

| ID | Severidad | Clasificación | Archivo:línea | Evidencia | Fuente | Confianza | Acción sugerida |
| --- | --- | --- | --- | --- | --- | --- | --- |
| E-01 | Crítica | OWASP A05:2025 / CWE-89 | `casos-prueba/pagos.js:23` | La consulta concatena `req.params.usuario` directamente en SQL; la ruta no muestra autenticación. | `ERR-01`; análisis manual | Alta | Parametrizar la consulta con `$1` y restringir el acceso al usuario autenticado. |
| E-02 | Crítica | OWASP A05:2025 / CWE-78 | `casos-prueba/pagos.js:51` | `exec('wkhtmltopdf ' + req.query.archivo + ' salida.pdf', ...)` concatena entrada de la solicitud en un comando del sistema. | `ERR-03`; Semgrep `javascript.lang.security.detect-child-process.detect-child-process`; ESLint `security/detect-child-process` | Alta | Evitar el shell; usar `execFile` o `spawn` con argumentos separados y validar `archivo` mediante lista permitida. |
| E-03 | Crítica | OWASP A01:2025 / CWE-862, CWE-639 (aprox.) | `casos-prueba/pagos.js:21-25` | `GET /pagos/:usuario` consulta y devuelve los pagos del usuario solicitado sin verificación visible de autenticación ni propiedad. | `ERR-08`; análisis manual | Alta | Exigir autenticación y comprobar la autorización sobre el usuario antes de consultar los pagos. |
| E-04 | Alta | OWASP A07:2025 / CWE-798 | `casos-prueba/pagos.js:13-14` | La URL de conexión contiene credenciales literales (`postgres://admi…:Sup3…@…`) y `API_KEY` tiene un fallback de ejemplo (`chan…`). | `ERR-13`; análisis manual | Alta — validez no verificada | Retirar los secretos del código, eliminar el fallback inseguro, usar configuración validada o un gestor de secretos y rotar las credenciales si son reales. |
| E-05 | Alta | OWASP A02:2025 / CWE-942 | `casos-prueba/pagos.js:11` | `cors({ origin: '*', credentials: true })` combina origen comodín y credenciales. | `ERR-20`; análisis manual | Alta | Restringir los orígenes a una lista permitida y habilitar credenciales solo para los que deban usarlas. |
| E-06 | Alta | OWASP A07:2025 / CWE-208 | `casos-prueba/pagos.js:33` | La clave recibida en `x-api-key` se compara con `API_KEY` mediante `===`. | `ERR-16`; análisis manual | Media | Comparar claves con `crypto.timingSafeEqual`, validando primero las longitudes y eliminando valores de fallback. |
| E-07 | Alta | OWASP A04:2025 / CWE-330 | `casos-prueba/pagos.js:36` | El recibo se genera con `Math.random().toString(36).slice(2)`. | `ERR-14`; análisis manual | Baja — no se verificó si el recibo se usa como credencial o control de acceso | Usar `crypto.randomUUID()` o `crypto.randomBytes()` si el recibo requiere impredecibilidad; no usarlo como mecanismo de autorización. |
| E-08 | Alta | OWASP A10:2025 / CWE-755, CWE-396 (aprox.) | `casos-prueba/pagos.js:21-23, 32-37` | Los handlers `async` esperan operaciones que pueden fallar, pero no muestran captura ni propagación explícita de rechazos; la versión de Express no está declarada. No verificado. | `ERR-23`; análisis manual | Baja — no verificado | Manejar rechazos y propagarlos al middleware central, verificando el comportamiento de la versión de Express desplegada. |
| E-09 | Media | OWASP A10:2025 / CWE-396 | `casos-prueba/pagos.js:54` | `catch (e) {}` descarta silenciosamente cualquier error capturado. | `ERR-24`; ESLint `no-empty` | Alta | Manejar explícitamente el error o propagarlo al middleware central; no dejar el bloque vacío. |
| E-10 | Media | OWASP A10:2025 / CWE-252 | `casos-prueba/pagos.js:51` | El callback de `exec` es `() => {}` y no procesa el posible error. | `ERR-26`; análisis manual | Alta | Recibir y comprobar el error del callback y propagarlo o responder de forma controlada. |
| E-11 | Alta | OWASP A10:2025 / CWE-400 | `casos-prueba/pagos.js:50` | El endpoint público ejecuta `fs.readFileSync('./plantilla.html', 'utf8')`, bloqueando sincrónicamente el event loop. | `ERR-29`; análisis manual | Alta | Usar lectura asíncrona y limitar la carga del endpoint. |
| E-12 | Media | OWASP A06:2025 / CWE-681, CWE-190 (aprox.) | `casos-prueba/pagos.js:35` | `const total = monto * IVA` calcula un importe con `Number`. | `ERR-31`; análisis manual | Media | Representar importes en centavos enteros o usar una biblioteca decimal con regla explícita de redondeo. |
| E-13 | Media | OWASP A10:2025 / CWE-369, CWE-129 (aprox.) | `casos-prueba/pagos.js:63, 67` | `moneda == 'PEN'` usa igualdad laxa y `suma / pagos.length` puede producir `NaN` con una lista vacía. La función no se llama en el archivo. | `ERR-32`; ESLint `eqeqeq`; análisis manual | Baja | Usar `===` y definir el comportamiento esperado para una lista vacía antes de calcular el promedio. |
| E-14 | Alta | OWASP A06:2025 / CWE-20 | `casos-prueba/pagos.js:23, 34-35, 51` | `req.params.usuario`, los campos de `req.body` y `req.query.archivo` se usan sin validación de esquema visible; las rutas GET no muestran autenticación. | `ERR-33`; análisis manual | Alta | Validar `params`, `body` y `query` en el borde con un esquema y comprobar autorización antes de procesar los datos. |
| E-15 | Alta | OWASP A03:2025 / CWE-1357 (aprox.) | `casos-prueba/pagos.js:7` | `require('pagos-fastpay-sdk-x9')` no aparece en el manifiesto ni en el lockfile. Su existencia en npm no se verificó. No verificado. | `ERR-34`; `PRO-01` | Baja — no verificado | Verificar el paquete en el registro npm y confirmar su procedencia antes de usarlo; sustituirlo si no corresponde a una dependencia legítima. |
| E-16 | Media | OWASP A03:2025 / CWE-1104, CWE-937 (aprox.) | `casos-prueba/pagos.js:2-7`; `package.json:1-19`; `package-lock.json:1-15` | `express`, `cors`, `pg` y `pagos-fastpay-sdk-x9` se importan pero no se declaran como dependencias de producción en los manifests. | `ERR-35`; inspección de manifests | Alta | Declarar las dependencias de producción necesarias, fijarlas mediante el lockfile y validar la instalación reproducible. |
| E-17 | Media | OWASP A02:2025 / CWE-693 (aprox.) | `casos-prueba/pagos.js:9-11, 68` | En el servicio no se observa configuración de `helmet` ni de timeouts para el servidor. | `ERR-21`; análisis manual | Baja — contexto de despliegue no verificado | Revisar el endurecimiento del despliegue y configurar headers y timeouts apropiados. |

## 3. Malas prácticas

| ID | Severidad | Clasificación | Archivo:línea | Evidencia | Fuente | Confianza | Acción sugerida |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MP-01 | Baja | Uso de `var` | `casos-prueba/pagos.js:15, 61` | ESLint `no-var` señala las declaraciones de `IVA` y `suma`. | CC-11 — `var` en lugar de `let/const`; ESLint `no-var` | Alta | Usar `const` para valores que no cambian y `let` para los que se reasignan. |
| MP-02 | Baja | Función sin uso | `casos-prueba/pagos.js:60` | ESLint `no-unused-vars` indica que la función `resumen` está definida pero no se usa en el archivo. | CC-10 — Variables, imports o parámetros sin uso; ESLint `no-unused-vars` | Alta | Eliminar la función si es obsoleta o conectarla a un uso previsto. |
| MP-03 | Baja | Exceso de parámetros | `casos-prueba/pagos.js:60` | `resumen` recibe cinco parámetros; ESLint `max-params` informa un máximo configurado de tres. | CC-05 — Parámetros por función; ESLint `max-params` | Alta | Agrupar los datos relacionados en un objeto de entrada o reducir el número de parámetros. |
| MP-04 | Media | Excepción no estándar | `casos-prueba/pagos.js:41` | `throw 'no autorizado'` lanza una cadena en lugar de una instancia de `Error`. | CC-19 — `throw` o `reject` con valores que no son `Error`; ESLint `no-throw-literal` | Alta | Lanzar una instancia de `Error` o de una clase derivada con el mensaje y estado HTTP apropiados. |
| MP-05 | Media | Acceso a datos dentro de rutas | `casos-prueba/pagos.js:23, 37` | Los handlers de Express ejecutan consultas SQL directamente. | CC-22 — Lógica de negocio o acceso a datos dentro del controlador/ruta | Alta | Extraer consultas y lógica de acceso a datos a servicios o repositorios. |
| MP-06 | Media | Versión de Node no declarada | `package.json:1-19` | El manifiesto no declara el campo `engines`, por lo que no fija la versión LTS objetivo de Node. | EST-01 — Versión de Node.js | Alta | Declarar la versión de Node compatible en `engines` y usarla en CI y despliegues. |

## No confirmados
No aplica en modo rápido.

## Acciones priorizadas
1. Retirar secretos del código, eliminar el fallback inseguro y dejar de registrar el encabezado de autorización.
2. Corregir la inyección SQL y la ejecución de comandos con entrada de usuario; proteger el acceso a pagos y limitar CORS.
3. Declarar las dependencias reales, validar las entradas y manejar los rechazos, errores de callbacks y recursos del endpoint de comprobantes.

## Limitaciones
No se ejecutó el servidor ni se verificó la validez de las credenciales, el uso del recibo como control de acceso, la versión desplegada de Express ni la existencia del SDK en npm. Los hallazgos que dependen de esas verificaciones están marcados con confianza Baja y “no verificado”. Semgrep reportó 1 alerta, confirmada en la línea 51; ESLint reportó 9 mensajes y npm audit reportó 0 vulnerabilidades, aunque sus metadatos indican 1 dependencia de producción mientras los manifests consultados no la declaran. El reporte de ESLint refleja el contenido del archivo auditado, pero sus hallazgos de estilo no se duplican cuando corresponden a problemas de seguridad o ejecución.
