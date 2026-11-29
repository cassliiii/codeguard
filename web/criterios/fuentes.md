# Fuentes y límites

Cada regla de CodeGuard lleva una etiqueta de origen. Así se distingue lo que viene de una fuente oficial de lo que es juicio propio.

| Etiqueta | Significado |
| --- | --- |
| <span class="badge of">OF</span> | Fuente oficial o valor por defecto de una herramienta reconocida |
| <span class="badge es">ES</span> | Estudio o artículo académico |
| <span class="badge cp">CP</span> | Criterio propio: heurística ajustable, no una norma |

## Mapa de fuentes

| Área | Fuente | Tipo |
| --- | --- | --- |
| Categorías de seguridad | OWASP Top 10:2025 y su mapeo a CWE | <span class="badge of">OF</span> |
| Patrones en Node | Guía oficial de seguridad de Node.js; "Don't Block the Event Loop"; OWASP Node.js Security Cheat Sheet | <span class="badge of">OF</span> |
| Rechazos no manejados | Documentación de Node: desde la versión 15 terminan el proceso | <span class="badge of">OF</span> |
| Hardening HTTP | Express: mejores prácticas en producción | <span class="badge of">OF</span> |
| Umbrales de complejidad | Valores por defecto de ESLint y de Biome | <span class="badge of">OF</span> |
| Arquitectura Node | nodebestpractices | <span class="badge of">OF</span> guía comunitaria |
| APIs deprecadas | Lista de deprecaciones de Node (DEP0005, DEP0034, DEP0044) | <span class="badge of">OF</span> |
| Paquetes inventados por IA | Spracklen et al., 2024: 21,3 % en JavaScript y 15,8 % en Python | <span class="badge es">ES</span> |
| Vulnerabilidades en código de IA | Pearce et al., 2021: alrededor de 40 % de 1 689 programas vulnerables | <span class="badge es">ES</span> |
| Atribución declarada | Documentación de GitHub (commits de agentes) y de Aider | <span class="badge of">OF</span> |
| Modo verificado | Self-consistency (Wang et al., 2022) | <span class="badge es">ES</span> |
| Pesos de procedencia, topes, niveles | Diseño de CodeGuard | <span class="badge cp">CP</span> |

## Lo que es criterio propio

- Pesos y topes de las señales de procedencia IA, y los cortes de nivel (30, 60, 80).
- Umbrales de callbacks anidados, duplicación, handler largo, cobertura inicial y tamaño de PR.
- El mapeo de severidad por criterio de explotación y sus ajustes.
- Los CWE marcados "aprox." y la clasificación de la contaminación de prototipo bajo A05.

## Lo que no se verificó

Se declara para no presentar como firme lo que no lo es:

- Umbrales de Sonar (S107, S138, S1192): la página no se pudo leer.
- Nombres exactos de los conjuntos de reglas de Semgrep: confirmar en `semgrep.dev/explore`.
- El código de respuesta del registro de npm para paquetes inexistentes y la codificación de paquetes con scope.
- Cifras por lenguaje de Veracode, GitClear y DORA (no se usan como fuente).
- El mapeo CWE exacto de las entradas "aprox.".
- La cita exacta del estudio de detectores (F1 de 43 a 45).

## Límites de la solución

- No ejecuta el código ni valida exploits: trabaja por lectura de código y reportes.
- Depende de que el modelo aplique el procedimiento. La variabilidad entre ejecuciones se reduce con el modo verificado, pero no desaparece.
- El modo verificado mide estabilidad, no corrección: un sesgo sistemático se repetiría en las tres pasadas.
- La verificación de paquetes necesita acceso al registro de npm.
- Los pesos requieren calibración con casos propios de cada organización.
- No hay garantía de cero falsos positivos. El diseño asegura que la evidencia débil se muestre como observación y no cambie la decisión.

## Referencias

- OWASP Top 10:2025: `top10.owasp.org/2025`
- Guía de seguridad de Node.js: `nodejs.org/en/docs/guides/security`
- Don't Block the Event Loop: `nodejs.org/en/docs/guides/dont-block-the-event-loop`
- Deprecaciones de Node: `nodejs.org/api/deprecations.html`
- OWASP Node.js Security Cheat Sheet: `cheatsheetseries.owasp.org`
- Express, seguridad en producción: `expressjs.com/en/advanced/best-practice-security.html`
- Node.js Best Practices: `github.com/goldbergyoni/nodebestpractices`
- ESLint, reglas: `eslint.org/docs/latest/rules`
- eslint-plugin-security: `github.com/eslint-community/eslint-plugin-security`
- Spracklen et al., "We Have a Package for You!": `arxiv.org/abs/2406.10279`
- Pearce et al., "Asleep at the Keyboard?": `arxiv.org/abs/2108.09293`
- Wang et al., "Self-Consistency": `arxiv.org/abs/2203.11171`
- Aider, atribución en Git: `aider.chat/docs/git.html`
