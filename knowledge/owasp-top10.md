# Catálogo de errores y vulnerabilidades (JavaScript / Node.js backend)

Versión 2.1 · 2026-11-29 · Fuente única para `codeguard-errores`. Base: OWASP Top 10:2025 + CWE + guía oficial de seguridad de Node.js + OWASP Node.js Cheat Sheet.

Etiquetas: **[OF]** fuente oficial · **[ES]** estudio · **[CP]** criterio propio.

## Categorías OWASP Top 10:2025 [OF] top10.owasp.org/2025
A01 Control de acceso defectuoso · A02 Configuración de seguridad incorrecta · A03 Fallos en la cadena de suministro de software · A04 Fallos criptográficos · A05 Inyección · A06 Diseño inseguro · A07 Fallos de autenticación · A08 Fallos de integridad de software o datos · A09 Fallos de registro y alerta · A10 Mal manejo de condiciones excepcionales.

Mapeos CWE confirmados contra la lista 2025: CWE-798 en A07; CWE-307 en A07; CWE-396, 252 y 369 en A10; CWE-942 en A02; CWE-532 en A09. CWE-1321 no figura en A08. Los CWE marcados "aprox." se clasifican por criterio propio y deben contrastarse con la página de cada categoría.

## Severidad [CP], alineada a bandas CVSS v3.x
| Severidad | Criterio en código | CVSS |
| --- | --- | --- |
| Crítica | Explotable de forma remota, sin autenticación, con ejecución de código, toma de cuenta o exfiltración masiva | 9.0-10.0 |
| Alta | Explotable con entrada controlada por el usuario, impacto serio en confidencialidad, integridad o disponibilidad | 7.0-8.9 |
| Media | Requiere condiciones (usuario autenticado, configuración concreta) o impacto limitado; fallo de lógica o caída parcial | 4.0-6.9 |
| Baja | Endurecimiento, sin vía de explotación visible | 0.1-3.9 |
Reglas: la severidad base está en la tabla ERR; sube un nivel si el dato proviene de `req.*` sin autenticación; baja un nivel si la entrada es una constante del servidor. Sin vía de explotación visible, la confianza es Baja.

## Condición de aplicación (vale para todos los ERR)
Un ERR es hallazgo solo si se cumplen las tres condiciones:
1. El patrón aparece en el código tal como está escrito.
2. No hay en el alcance un control que lo neutralice (validación, guarda, parametrización, manejo de errores).
3. Existe un camino plausible por el que un dato no confiable llegue a ese punto.
Si falla la 2, no es hallazgo. Si falla solo la 3, se reporta con confianza Baja.

## Escala de confianza
- Alta: el patrón y el camino del dato son visibles en el código revisado.
- Media: el patrón es visible y el camino del dato se infiere.
- Baja: el hallazgo depende de supuestos o de algo no verificado.
La confianza no cambia la severidad del catálogo.

## Alcance del catálogo
- Cubre JavaScript y Node.js backend (`.js`, `.mjs`, `.cjs`). TypeScript se trata como JavaScript, sin reglas de tipos.
- Los patrones se aplican por equivalencia en otros frameworks (Fastify, Koa, Nest, Hapi): por ejemplo, `req.body` equivale a `request.body`. El framework y su versión se toman del contexto Node del proyecto.

## Catálogo ERR
Columnas: patrón a buscar · CWE · OWASP · severidad base · corrección · origen.

### Inyección y ejecución (A05)
| ID | Patrón | CWE | Sev. | Corrección | Origen |
| --- | --- | --- | --- | --- | --- |
| ERR-01 | SQL armado con concatenación o template literal con datos del usuario (`query`, `pg`, `mysql`, `sequelize.query`, `knex.raw`) | 89 | Alta | Consultas parametrizadas (`$1`, `?`) | [OF] OWASP; Semgrep |
| ERR-02 | NoSQL: `find(req.body)`, `$where`, operadores `$ne/$gt` aceptados del cliente | 943 (aprox.) | Alta | Validar tipos con esquema; evitar `$where` | [OF] OWASP Node.js Cheat Sheet |
| ERR-03 | `child_process.exec/execSync` con concatenación de entrada | 78 | Crítica | `execFile`/`spawn` con arreglo de argumentos y lista blanca | [OF] guía Node |
| ERR-04 | `eval`, `new Function`, `vm.runIn*`, `setTimeout(string)` con datos externos | 94 | Crítica | Eliminar; usar parsers o tablas de despacho | [OF] ESLint `no-eval`, `no-implied-eval`, `no-new-func` |
| ERR-05 | XSS: HTML con entrada sin escapar (`res.send` con HTML, `innerHTML`, plantillas sin escape `<%-`, `{{{`) | 79 | Media | Escapar/sanear; plantillas con autoescape | [OF] OWASP |

### Control de acceso y solicitudes (A01)
| ID | Patrón | CWE | Sev. | Corrección | Origen |
| --- | --- | --- | --- | --- | --- |
| ERR-06 | Ruta de archivo con entrada del usuario sin normalizar ni validar el prefijo (`fs.*`, `sendFile`, `path.join(req…)`) | 22 | Alta | `path.resolve` + comprobar que empieza por el directorio base | [OF] guía Node (CWE-552 relacionado) |
| ERR-07 | SSRF: `fetch/axios/http.get` hacia URL del usuario sin lista blanca | 918 | Alta | Lista blanca de hosts; bloquear IP internas | [OF] OWASP 2025 (A01) |
| ERR-08 | Endpoint sin autenticación o sin verificación de propiedad (IDOR: `findById(req.params.id)` sin comprobar dueño) | 862/639 (aprox.) | Alta | Middleware de auth y filtro por usuario | [OF] OWASP A01 |
| ERR-09 | Mass assignment: `Model.create(req.body)`, `Object.assign(doc, req.body)` | 915 (aprox.) | Media | Lista blanca de campos | [OF] OWASP Cheat Sheet |
| ERR-10 | Redirección con URL del usuario sin validar | 601 (aprox.) | Media | Lista blanca de destinos | [OF] OWASP |
| ERR-11 | Contaminación de prototipo: merge/asignación recursiva con claves del usuario sin filtrar `__proto__`, `constructor`, `prototype` | 1321 | Alta | Filtrar claves, `Object.create(null)`, `Map` | [OF] guía Node (no está en el mapeo OWASP 2025; se clasifica bajo A05 por [CP]) |
| ERR-12 | Subida de archivos sin límites ni filtro de tipo (`multer` sin `limits`/`fileFilter`) | 434/400 (aprox.) | Media | Límites de tamaño, tipos permitidos | [CP] |

### Configuración, criptografía y autenticación (A02, A04, A07)
| ID | Patrón | CWE | Sev. | Corrección | Origen |
| --- | --- | --- | --- | --- | --- |
| ERR-13 | Secreto, clave o credencial literal en el código | 798 (A07) | Alta; Crítica si es credencial real de producción | Variables de entorno o gestor de secretos | [OF] OWASP/CWE; Semgrep |
| ERR-14 | Aleatoriedad débil (`Math.random`) para tokens, ids, contraseñas | 330 (A04) | Alta | `crypto.randomBytes` / `crypto.randomUUID` | [OF] OWASP; [ES] frecuente en código de IA |
| ERR-15 | Hash débil para contraseñas (md5, sha1, sha256 sin sal) o `createCipher`, ECB | 327/328/916 (aprox., A04) | Alta | bcrypt, scrypt o argon2; `createCipheriv` con modo autenticado | [OF] OWASP Cheat Sheet; deprecación en Node |
| ERR-16 | Comparación con `===`, `!==` o `==` de un valor de la solicitud (cabecera, token, firma, API key) contra un secreto o token esperado | 208 | Media | `crypto.timingSafeEqual` | [OF] guía Node; ESLint-security `detect-possible-timing-attacks` |
| ERR-17 | JWT: `verify` sin `algorithms`, uso de `decode` como verificación, secreto débil, sin expiración | 347 (aprox., A07) | Alta | Fijar algoritmo, verificar, `expiresIn` | [OF] OWASP Cheat Sheet |
| ERR-18 | Login sin límite de intentos ni bloqueo | 307 (A07) | Media | Rate limit, retardo progresivo | [OF] guía Node; OWASP |
| ERR-19 | TLS desactivado: `rejectUnauthorized: false`, `NODE_TLS_REJECT_UNAUTHORIZED=0` | 295 (aprox.) | Alta | Validar certificados | [OF] docs de Node |
| ERR-20 | CORS permisivo: `origin: '*'` con credenciales o reflejo del `Origin` | 942 (A02) | Media; Alta si hay credenciales | Lista blanca de orígenes | [OF] OWASP |
| ERR-21 | Endurecimiento HTTP ausente: sin `helmet`, `x-powered-by` activo, cookies sin `httpOnly/secure/sameSite`, stack trace enviado al cliente, sin timeouts de servidor | 209/693/444 (aprox.) | Baja a Media | `helmet`, flags de cookie, manejador de errores sin stack, timeouts | [OF] Express production best practices; guía Node |

### Logs y datos (A09)
| ID | Patrón | CWE | Sev. | Corrección | Origen |
| --- | --- | --- | --- | --- | --- |
| ERR-22 | Secretos o datos personales en logs (`console.log(password/token/body)`) | 532 (A09) | Media | Redactar campos sensibles; logger con redacción | [OF] OWASP Cheat Sheet |

### Manejo de condiciones excepcionales y robustez (A10)
| ID | Patrón | CWE | Sev. | Corrección | Origen |
| --- | --- | --- | --- | --- | --- |
| ERR-23 | Promesa rechazada sin manejo: handler `async` sin `try/catch` ni propagación a `next`, promesa sin `await` ni `.catch`. Desde Node 15 un rechazo no manejado termina el proceso | 755/396 (aprox., A10) | Alta | `try/catch`, wrapper de async, `.catch` | [OF] docs de Node (unhandled rejections `throw`). Depende del framework y su versión (Express 4 no captura rechazos async; confirmar el comportamiento de la versión en uso) |
| ERR-24 | Excepción silenciada: `catch {}` vacío o que solo traga el error | 396 (A10) | Media | Registrar y propagar o manejar | [OF] CWE-396 en A10 |
| ERR-25 | `process.on('uncaughtException')` que sigue ejecutando sin reiniciar | 396/754 (aprox.) | Media | Registrar y terminar; reinicio por supervisor | [OF] docs de Node |
| ERR-26 | Callback con `err` ignorado, o `res.send` sin `return` seguido de otro envío | 252 (A10) | Media | Revisar `err`, `return` | [OF] CWE-252 en A10 |
| ERR-27 | Falta `await` en operación asíncrona; `forEach(async …)` | 252 (aprox.) | Media | `await`, `for…of`, `Promise.all` | [CP] |
| ERR-28 | Recurso sin liberar: conexión DB, stream sin manejador `error`, file handle, `setInterval` sin `clear`, listeners acumulados | 772/404 (aprox.) | Media | `finally`, `pipeline`, `close`, `clear*` | [OF] docs de Node (streams) |
| ERR-29 | Bloqueo del event loop en rutas de petición: `*Sync` (`readFileSync`, `pbkdf2Sync`, `execSync`), `JSON.parse` de entradas grandes, bucles pesados | 400 | Media; Alta en endpoint público | API asíncrona, `worker_threads`, límites de tamaño | [OF] guía "Don't Block the Event Loop" |
| ERR-30 | ReDoS: expresión regular con cuantificadores anidados o alternancias solapadas aplicada a entrada del usuario | 1333/400 | Media | Reescribir, límites de longitud, `re2` | [OF] guía Node; ESLint-security `detect-unsafe-regex` |

### Lógica y datos
| ID | Patrón | CWE | Sev. | Corrección | Origen |
| --- | --- | --- | --- | --- | --- |
| ERR-31 | Dinero con `Number` (0.1+0.2), `toFixed` como redondeo, sin entero en centavos ni librería decimal | 681/190 (aprox.) | Media | Enteros en centavos o decimal.js/big.js | [CP] |
| ERR-32 | División por cero (en JS da `Infinity`/`NaN`, sin excepción), promedio de lista vacía sin control previo, acceso fuera de rango sin comprobar longitud (`undefined` y luego `TypeError`), `NaN` propagado, `==` con coerción | 369/129 (aprox.) | Media | Validar divisor, longitud y tipos | [OF] CWE-369 en A10 |
| ERR-33 | Entrada sin validar: `req.body/query/params` usados sin esquema (zod, joi, ajv) | 20 | Media | Validar en el borde | [OF] OWASP Cheat Sheet |

### Cadena de suministro (A03)
| ID | Patrón | CWE | Sev. | Corrección | Origen |
| --- | --- | --- | --- | --- | --- |
| ERR-34 | Dependencia importada que no existe en npm (según PRO-01 de `senales-codigo-ia.md`) | 1357 (aprox.) | Alta | Retirar o reemplazar por paquete real | [OF] guía Node; [ES] Spracklen 2024. Sin verificar, confianza Baja |
| ERR-35 | Dependencia usada y no declarada en `package.json`; sin lockfile; versiones `*`/`latest`; dependencias con vulnerabilidades según `npm audit` si hay reporte | 1104/937 (aprox.) | Media; Alta si hay CVE crítico | Declarar, fijar, `npm ci`, auditar | [OF] guía Node; nodebestpractices |

### Fuera de catálogo
| ID | Uso |
| --- | --- |
| ERR-99 | Hallazgo que no encaja en ninguna fila. Criterio general, confianza máxima Media, se indica "fuera de catálogo" |

## Herramientas de apoyo (reportes en `reportes/`)
- Semgrep (JSON en `reportes/semgrep.json`): conjuntos sugeridos `p/javascript`, `p/nodejs`, `p/security-audit` [nombres a confirmar en semgrep.dev/explore]. Cada alerta se confirma contra el código o se descarta como falso positivo.
- `eslint-plugin-security`: 15 reglas con muchos falsos positivos (p. ej. `detect-object-injection`); se usa como pista, nunca como prueba.
- `npm audit`: sirve para ERR-35.