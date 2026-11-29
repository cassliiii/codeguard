# Señales de procedencia IA (JavaScript / Node.js backend)

Versión 2.0 · 2026-11-29 · Fuente única de señales, pesos, cálculo y niveles para `codeguard-procedencia-ia`.

## Principio
No existe un detector fiable de código generado con IA: los estudios de detectores reportan F1 de ~43-45 en datasets distintos al de entrenamiento y caídas a ~0.50 de exactitud cuando cambia el modelo generador [ES]. Por eso este archivo prioriza **hechos verificables** (paquetes que no existen, APIs inventadas, residuos literales, atribución declarada) y trata el estilo como evidencia débil. El resultado es una **probabilidad con evidencia, nunca un veredicto**, con máximo 90 %.

Etiquetas de origen: **[OF]** fuente oficial · **[ES]** estudio o paper · **[CP]** criterio propio (heurística, ajustable).

## Nivel A: hechos verificables (peso alto)
| ID | Señal | Peso | Evidencia exigida | Falsos positivos a descartar | Origen |
| --- | --- | --- | --- | --- | --- |
| SIG-01 | Paquete importado que no existe en npm (404 en el registro). Si la consulta no fue posible: "no verificado", peso 15 | 35 | Nombre exacto, archivo:línea del `require`/`import`, resultado de PRO-01 | Ver exclusiones de PRO-01 | [ES] Spracklen et al. 2024: 21,3 % de paquetes inventados en JS (15,8 % en Python); 43 % se repite en 10/10 intentos. Peso [CP] |
| SIG-02 | API, método u opción que no existe (en la doc de Node de la versión usada o en el paquete instalado). Solo cuenta con una duda concreta y citada (nombre o versión que la doc no respalda); una API estable y documentada no cuenta, ni la falta de `engines`. Con duda concreta no comprobable: "no verificado", peso 12 | 30 | Llamada citada, doc o fuente consultada, versión | Método agregado en versión nueva: comparar con `engines` / versión del paquete | [CP] sobre alucinación de APIs |
| SIG-03 | Residuo literal de asistente: frases como "Here is the…", "As an AI", "I hope this helps", marcadores `// ... rest of the code`, `// existing code here`, bloques con fences de Markdown dentro del archivo | 30 | Texto literal y línea | Documentación que cita esas frases a propósito | [CP] |

## Nivel B: señales contextuales (suman hasta 30)
| ID | Señal | Peso | Evidencia exigida | Origen |
| --- | --- | --- | --- | --- |
| SIG-04 | Estilo distinto al del resto del repo (indentación, módulos CJS/ESM, manejo de errores, nombres) | 10 | Comparación real citando al menos 2 archivos del repo con su línea. Sin comparación, no suma | [CP] |
| SIG-05 | Historial: archivo de 200 líneas o más en un solo commit, sin iteraciones, correcciones ni pruebas posteriores | 8 | Hash del commit y tamaño (vía MCP de GitHub). Sin acceso al historial: "no verificable" | [CP] |
| SIG-06 | Uso de APIs de Node ya deprecadas (`new Buffer()` DEP0005, `fs.exists` DEP0034, `util.isArray` DEP0044) o de patrones anteriores a la versión declarada en `engines` | 6 | Línea y número DEP | [OF] lista de deprecaciones de Node; el peso es [CP]. El modelo repite patrones de su entrenamiento, pero también hay código humano antiguo |
| SIG-07 | Dos o más patrones inseguros típicos del código generado (`Math.random` para tokens CWE-330, `eval` CWE-94, `innerHTML` CWE-79, `exec` con concatenación CWE-78) | 6 | Al menos 2 categorías distintas con línea. Se cruza con ERR del archivo `owasp-top10.md` | [ES] Pearce et al. 2021 (~40 % de programas vulnerables en 89 escenarios); peso [CP] |
| SIG-08 | Marcadores de ejemplo sin reemplazar: `your-api-key`, `changeme`, `example.com`, datos `foo/bar`, `// TODO: implement` en funciones expuestas | 8 | Literal y línea | [CP] |

## Nivel C: señales débiles (suman hasta 15 en total)
Solo apoyan; nunca bastan para pasar de "Posible".
| ID | Señal | Peso | Evidencia exigida |
| --- | --- | --- | --- |
| SIG-09 | Comentarios que repiten lo que hace la línea, en al menos la mitad de las funciones | 4 | 3 ejemplos con línea |
| SIG-10 | JSDoc uniforme en todas las funciones, incluso triviales (mínimo 5 funciones) | 3 | Conteo funciones con/sin JSDoc |
| SIG-11 | Nombres genéricos dominantes (`data`, `result`, `response`, `item`, `handler`, `temp`) | 3 | Conteo y ejemplos |
| SIG-12 | `try/catch` genérico con el mismo log idéntico en 3 o más sitios | 4 | 3 líneas |
| SIG-13 | Estructura simétrica de boilerplate (validar, try, responder) repetida sin variación | 3 | 3 funciones citadas |
| SIG-14 | Mezcla sin motivo de callbacks, promesas y async/await en el mismo archivo | 3 | Líneas de cada estilo |

Todas las del Nivel C son [CP]: son rasgos que también produce un humano disciplinado o un formateador.

## Contraseñales (restan)
| ID | Contraseñal | Resta | Efecto |
| --- | --- | --- | --- |
| CTR-01 | Existe Prettier/ESLint configurado en el repo | 5 | Explica uniformidad: aplica sobre SIG-04, SIG-10, SIG-13 |
| CTR-02 | Archivo producido por generador (express-generator, Nest CLI, create-*, plantilla del repo) | 5 | Ignorar Nivel C de ese archivo |
| CTR-03 | Historial incremental: commits pequeños, mensajes específicos, correcciones | 10 | Vía MCP |
| CTR-04 | Commit anterior a 2021 (antes de los asistentes de código masivos) | 20 | [CP] |
| CTR-05 | Rasgos humanos: typos, jerga local, TODO personales, comentarios de contexto interno | 5 | Mostrar ejemplo |
| CTR-06 | El estándar de la empresa exige JSDoc/comentarios (EST) | 0 | Anula SIG-09 y SIG-10; no resta además |

CTR-01 y CTR-02 solo restan si hay presente una señal a la que aplican, y como máximo el peso de esas señales.

## Declaración explícita (se informa aparte, no suma al puntaje)
| ID | Declaración | Evidencia |
| --- | --- | --- |
| DEC-01 | Atribución en commits: trailer `Co-authored-by` con asistente (Copilot, Claude…), `Agent-Logs-Url`, sufijo "(aider)" en autor/committer, "Generated with…" | Hash y trailer literal. [OF] docs de GitHub (commits de agentes de Copilot) y de Aider |
| DEC-02 | Declaración en PR, README o comentario (se contrasta con EST-23) | Cita textual y ubicación |

Si hay DEC, el informe dice "Uso de IA declarado" y el puntaje inferido se presenta como complemento. Declarar IA no es una falta; no declararla solo es incumplimiento si EST-23 lo exige.

## Cálculo [CP]
1. Nivel A: suma de pesos (cada señal cuenta una vez).
2. Nivel B: suma, tope 30. Nivel C: suma, tope 15.
3. Restar contraseñales. Mínimo 0, máximo 90.
4. Regla de tope: sin ninguna señal de Nivel A ni DEC, el puntaje máximo es 59.
5. Una señal cuenta solo si su evidencia cumple la columna "Evidencia exigida". Si no, se lista en "buscadas, no encontradas".

| Puntaje | Nivel |
| --- | --- |
| 0-29 | Improbable |
| 30-59 | Posible |
| 60-79 | Probable |
| 80-90 | Muy probable |

Confianza: **Alta** con al menos una señal A verificada y una B; **Media** con solo A, o B más C; **Baja** con solo C o con evidencia "no verificada".

## PRO-01 Verificación de paquetes (npm)
1. Extraer nombres de `require()`, `import … from` e `import()` del alcance.
2. Excluir antes de consultar: módulos nativos de Node (con o sin `node:`, p. ej. fs, path, http, https, crypto, stream, events, util, os, url, child_process, zlib, readline, worker_threads, assert, buffer, net, dns, tls, cluster, perf_hooks, timers, y `node:test`), rutas relativas o absolutas, alias (`paths` de tsconfig/jsconfig, campo `imports` con `#`), paquetes de `workspaces`, y paquetes privados o con registro propio en `.npmrc`.
3. Si el paquete figura en `package-lock.json` con `resolved` e `integrity`, se considera existente.
4. Si no, consultar `https://registry.npmjs.org/<paquete>` (para scoped, confirmar la codificación `@scope%2Fnombre`, no verificada). 404 resulta en SIG-01 con la nota "no existe en el registro público". Sin acceso de red: SIG-01 "no verificado".
5. Si el paquete existe pero no está en `package.json`, no es SIG-01: es dependencia no declarada (ERR de dependencias).
6. Paquete que existe pero es muy reciente y de pocas descargas: se indica "revisar manualmente" sin sumar puntos [CP] (riesgo de registro malicioso de nombres alucinados).

## Límites
- La probabilidad no prueba autoría ni identifica personas.
- Código mixto: el puntaje es del archivo completo.
- Un código humano muy limpio puede parecer IA y un código de IA editado puede parecer humano.
- Los pesos y niveles son heurísticos y deben calibrarse con casos propios de la organización.