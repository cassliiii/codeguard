# Buenas prácticas y malas prácticas (JavaScript / Node.js backend)

Versión 2.1 · 2026-11-29 · Fuente única para `codeguard-malas-practicas`.

Etiquetas: **[OF]** fuente oficial o valor por defecto de herramienta · **[CP]** criterio propio. Los umbrales son valores por defecto de ESLint, Biome o nodebestpractices cuando se indica; `estandares-empresa.md` puede sobrescribirlos.

Reglas generales:
- Una mala práctica es de mantenibilidad. Nunca supera severidad **Media**. Si el problema provoca un fallo o una vulnerabilidad, es un ERR (ver `owasp-top10.md`) y aquí no se repite.
- Severidad por defecto: Baja. Se indica Media donde corresponde.
- Un umbral solo se reporta con la medición real (líneas, conteos) y la función citada.

## Condición de aplicación (vale para todos los CC)
Una práctica es hallazgo solo si se cumplen las tres condiciones:
1. Se midió o se observó en el código y se cita la medición o la línea.
2. El proyecto no declara una convención distinta a propósito (EST de la empresa o configuración del linter del repo). Si la declara, rige esa convención.
3. No es código generado, de terceros o de configuración automática.
Si falla la 2 o la 3, no es hallazgo.

## Escala de confianza
- Alta: el patrón y el camino del dato son visibles en el código revisado.
- Media: el patrón es visible y el camino del dato se infiere.
- Baja: el hallazgo depende de supuestos o de algo no verificado.
La confianza no cambia la severidad del catálogo.

## Complejidad y tamaño
| ID | Práctica | Umbral | Sev. | Origen |
| --- | --- | --- | --- | --- |
| CC-01 | Complejidad cognitiva por función | mayor que 15 | Media | [OF] valor por defecto de Biome `noExcessiveCognitiveComplexity` |
| CC-02 | Complejidad ciclomática por función | mayor que 20 | Media | [OF] ESLint `complexity` (defecto 20) |
| CC-03 | Anidamiento de bloques | mayor que 4 | Media | [OF] ESLint `max-depth` (defecto 4) |
| CC-04 | Callbacks anidados ("callback hell") | 3 o más niveles (ESLint tolera 10) | Media | [CP]; referencia `max-nested-callbacks` |
| CC-05 | Parámetros por función | mayor que 3 | Baja | [OF] ESLint `max-params` (defecto 3) |
| CC-06 | Longitud de función | mayor que 50 líneas | Media | [OF] ESLint `max-lines-per-function` (defecto 50) |
| CC-07 | Longitud de archivo | mayor que 300 líneas | Baja | [OF] ESLint `max-lines` (defecto 300) |
| CC-08 | Literales repetidos o números mágicos (umbrales, puertos, tasas) | texto repetido 3 veces o más | Baja | [CP]; Sonar S1192 existe pero su umbral no fue verificado |
| CC-09 | Código duplicado | bloques de 6 líneas o más repetidos 3 veces o más | Media | [CP]; herramienta sugerida `jscpd` |

## Higiene del lenguaje
| ID | Práctica | Umbral | Sev. | Origen |
| --- | --- | --- | --- | --- |
| CC-10 | Variables, imports o parámetros sin uso; código inalcanzable o comentado | cualquier caso | Baja | [OF] ESLint `no-unused-vars`, `no-unreachable` (recomendadas) |
| CC-11 | `var` en lugar de `let/const` | cualquier caso | Baja | [OF] ESLint `no-var`, `prefer-const` |
| CC-12 | Igualdad laxa `==` en lugar de `===` | cualquier caso | Baja | [OF] ESLint `eqeqeq` |
| CC-13 | Ternarios anidados | 2 o más niveles | Baja | [OF] ESLint `no-nested-ternary` |
| CC-14 | Funciones `async` sin `await`; promesas anidadas en vez de `async/await` | cualquier caso | Baja | [OF] ESLint `require-await`; nodebestpractices (async/await) |
| CC-15 | Nombres genéricos (`data`, `tmp`, `x`, `handler2`) o sin convención camelCase | repetido en el archivo | Baja | [OF] nodebestpractices (convenciones de nombres) |
| CC-16 | Comentarios que explican el "qué" en lugar del "porqué"; comentarios obsoletos; TODO/FIXME sin dueño ni fecha | 3 o más | Baja | [CP] |
| CC-17 | Estilos de módulo mezclados sin motivo (`require` y `import`) | mismo paquete | Baja | [CP] |
| CC-18 | APIs de Node deprecadas: `new Buffer()` (DEP0005), `fs.exists` (DEP0034), `util.isArray` (DEP0044) | cualquier caso | Media | [OF] lista de deprecaciones de Node |

## Errores y registro (aspecto de mantenibilidad)
| ID | Práctica | Umbral | Sev. | Origen |
| --- | --- | --- | --- | --- |
| CC-19 | `throw` o `reject` con valores que no son `Error` (strings, objetos) | cualquier caso | Media | [OF] ESLint `no-throw-literal`, `prefer-promise-reject-errors`; nodebestpractices (objeto Error) |
| CC-20 | Manejo de errores disperso: cada ruta responde su error a mano, sin manejador central | 3 o más rutas | Media | [OF] nodebestpractices (manejo centralizado); Express (error-handling middleware) |
| CC-21 | `console.log` como logging en servicios, sin niveles ni formato estructurado | cualquier caso | Baja | [OF] nodebestpractices (logger maduro: pino, winston) |

## Estructura y configuración
| ID | Práctica | Umbral | Sev. | Origen |
| --- | --- | --- | --- | --- |
| CC-22 | Lógica de negocio o acceso a datos dentro del controlador/ruta | handler con más de 30 líneas o con consultas directas | Media | [OF] nodebestpractices (capas, Express dentro de sus límites); umbral [CP] |
| CC-23 | Estructura por tipo técnico en vez de componentes de dominio | proyecto con 3 o más dominios mezclados | Baja | [OF] nodebestpractices (estructura por componentes) |
| CC-24 | Configuración: `process.env` disperso por el código, sin validación ni valores por defecto al arrancar; constantes de entorno quemadas | 3 o más lecturas fuera de un módulo de configuración | Media | [OF] nodebestpractices (configuración jerárquica, fallar rápido) |
| CC-25 | Estado global mutable de módulo compartido entre peticiones (el servidor debe ser sin estado) | cualquier caso | Media | [OF] nodebestpractices (sin estado); [CP] |
| CC-26 | Sin cierre ordenado del proceso (`SIGTERM`/`SIGINT`) ni cierre de servidor y conexiones | servicio sin ningún manejador | Baja | [OF] nodebestpractices (shutdown); Express production best practices |

## Dependencias y pruebas
| ID | Práctica | Umbral | Sev. | Origen |
| --- | --- | --- | --- | --- |
| CC-27 | Dependencias: sin lockfile, versiones `*`/`latest`, paquetes de desarrollo en `dependencies`, paquetes declarados sin uso | cualquier caso | Media | [OF] nodebestpractices (bloquear dependencias, `npm ci`) |
| CC-28 | Pruebas ausentes o parciales: funciones exportadas o rutas sin prueba; pruebas sin aserciones | cobertura inferior a EST-12 o funciones públicas sin prueba | Media | [OF] nodebestpractices (pruebas); umbral desde `estandares-empresa.md` |

## Fuera de catálogo
| ID | Uso |
| --- | --- |
| CC-99 | Mala práctica que no encaja en ninguna fila. Criterio general, severidad Baja, se indica "fuera de catálogo" |

## Cruces con otros archivos (evitar duplicados)
- Bloqueo del event loop, promesas sin manejo, secretos y `catch` vacío son **ERR**, no CC.
- APIs deprecadas se reportan aquí (CC-18) y se citan como señal débil en `senales-codigo-ia.md` (SIG-06) sin duplicar el hallazgo.