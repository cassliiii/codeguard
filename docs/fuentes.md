# CodeGuard v2: fundamentos técnicos y fuentes (JavaScript / Node.js backend)

Versión 2.0 · 2026-11-29. Explica qué criterio usa cada archivo, de dónde sale, qué es juicio propio y cuáles son sus límites.

## 1. Cómo se sostiene cada criterio
Cada regla del conocimiento lleva una etiqueta: **[OF]** fuente oficial o valor por defecto de una herramienta reconocida, **[ES]** estudio o paper, **[CP]** criterio propio. Lo [CP] se declara como heurística ajustable, no como norma.

| Área | Qué se evalúa | Fuente principal | Tipo |
| --- | --- | --- | --- |
| Clasificación de errores | Categorías A01 a A10 y CWE | OWASP Top 10:2025 (top10.owasp.org/2025) con su mapeo oficial a CWE | [OF] |
| Patrones de error en Node | Inyección, SSRF, traversal, prototype pollution, ReDoS, timing, bloqueo del event loop | Guía oficial de seguridad de Node.js; "Don't Block the Event Loop"; OWASP Node.js Security Cheat Sheet | [OF] |
| Manejo de errores | Rechazos no manejados terminan el proceso desde Node 15; `catch` vacío; callbacks | Documentación de Node (unhandled rejections), CWE-396/252/369 en A10 | [OF] |
| Hardening HTTP | helmet, cookies, timeouts, NODE_ENV | Express: production best practices (seguridad y rendimiento) | [OF] |
| Umbrales de complejidad y tamaño | 15 cognitiva, 20 ciclomática, 4 anidamiento, 3 parámetros, 50 y 300 líneas | Valores por defecto de ESLint y de Biome (cognitiva 15) | [OF] |
| Prácticas de arquitectura | Capas, componentes, configuración, logger, apagado ordenado, dependencias | Repositorio `goldbergyoni/nodebestpractices` | [OF] guía comunitaria de referencia |
| APIs deprecadas | `new Buffer()`, `fs.exists`, `util.isArray` | Lista de deprecaciones de Node (DEP0005, DEP0034, DEP0044) | [OF] |
| Herramientas | Semgrep, `eslint-plugin-security` (15 reglas, con muchos falsos positivos), `npm audit` | Documentación de cada herramienta | [OF] |
| Paquetes inventados por IA | Verificación contra npm | Spracklen et al. 2024: 21,3 % en JavaScript frente a 15,8 % en Python; 43 % de las alucinaciones se repite en 10 de 10 intentos | [ES] |
| Vulnerabilidades típicas de código de IA | CWE-330, 94, 79, 78 | Pearce et al. 2021: alrededor de 40 % de 1 689 programas vulnerables en 89 escenarios | [ES] |
| Atribución declarada | Trailers `Co-authored-by`, `Agent-Logs-Url`, sufijo "(aider)" | Changelog de GitHub sobre commits de agentes de Copilot; documentación de Aider | [OF] |
| Modo verificado | 3 pasadas y acuerdo por mayoría | Self-consistency (Wang et al., 2022) y la variabilidad entre ejecuciones de los LLM | [ES] |
| Severidad | Crítica/Alta/Media/Baja | Bandas CVSS v3.x; el mapeo a código es propio | [OF] bandas, [CP] mapeo |

## 2. Qué es juicio propio (y se declara)
- Los **pesos** de las señales de procedencia, los topes por nivel (B 30, C 15), la regla "sin Nivel A ni declaración no pasa de 59 %" y los cortes de nivel (30, 60, 80).
- El umbral de callbacks anidados (3), de duplicación (6 líneas, 3 veces), de handler largo (30 líneas), de cobertura inicial (70 %) y de tamaño de PR (400).
- El mapeo de severidad por criterio de explotación y los ajustes de un nivel por origen del dato.
- La clasificación de CWE marcados "aprox." y de ERR-11 (prototype pollution) bajo A05.

## 3. Por qué la procedencia IA es una probabilidad
Los estudios de detectores de código generado reportan F1 cercano a 43-45 entre datasets distintos y caída de exactitud a 0.50 al cambiar de generador. Por eso el diseño:
1. Prioriza hechos verificables: paquete inexistente, API inexistente, residuo literal, atribución declarada.
2. Limita las señales de estilo (Nivel C) y las usa solo como apoyo.
3. Exige evidencia por señal y comparación real para las señales contextuales.
4. Resta con contraseñales (formateadores, generadores, historial incremental, fechas previas a los asistentes).
5. Pone un tope de 90 % y no emite veredictos ni acusa a personas.

## 4. Cómo queda trazable el agente
- Los agentes no contienen reglas: recorren todos los IDs de `knowledge/` y citan versión.
- El orquestador valida que cada ID citado exista (incluye ERR-99 y CC-99 como "fuera de catálogo").
- Ningún hallazgo sin archivo, línea, fuente y confianza; verificación no concluyente se reporta con confianza Baja.
- Modo verificado: tres pasadas, acuerdo 3/3 Alta, 2/3 Media, 1/3 "No confirmados".
- Cambiar un estándar solo exige editar `knowledge/`; los agentes no se modifican.

## 5. Elementos no verificados (decláralos si te preguntan)
- Umbrales de Sonar S107, S138 y S1192 (la página no se pudo leer); por eso CC-08 usa umbral propio.
- Nombres exactos de rulesets de Semgrep (`p/owasp-top-ten`, `p/jwt`, `p/secrets`); en `owasp-top10.md` figuran como sugeridos, a confirmar.
- Código 404 del registro npm para paquetes inexistentes y codificación de paquetes con scope (`@scope%2Fnombre`); PRO-01 pide confirmarlo en la primera prueba.
- Cifras por lenguaje de Veracode, GitClear y DORA (no se usan como fuente).
- Detalle de deprecaciones DEP0060, 0064, 0066, 0106, 0111, 0147, 0169 (no incluidas).
- Bandas CVSS: tomadas de la especificación v3.x según la herramienta de lectura, no desde la página del estándar.
- Mapeo CWE exacto de las entradas marcadas "aprox." en `owasp-top10.md`.
- Referencia exacta del estudio de detectores (F1 ~43-45): confirma autor y año antes de citarlo en la presentación.

## 6. Límites de la solución
- No ejecuta el código ni valida exploits; trabaja por lectura de código y reportes.
- Depende de que el LLM aplique el procedimiento; la variabilidad se reduce con el modo verificado, no desaparece.
- La verificación de paquetes necesita acceso al registro; sin él, se declara "no verificado".
- Los pesos requieren calibración con casos propios de la organización (falsos positivos y negativos medidos).

## 7. Cómo validarlo (sugerido)
Un caso Node con errores sembrados y un caso limpio, con su archivo de resultado esperado. Medir por agente: errores sembrados detectados, falsos positivos en el limpio (meta: 0 de severidad Media o superior), procedencia dentro del rango esperado y variación entre corridas.

## Fuentes
- OWASP Top 10:2025: https://top10.owasp.org/2025/
- Guía de seguridad de Node.js: https://nodejs.org/en/docs/guides/security
- Don't Block the Event Loop: https://nodejs.org/en/docs/guides/dont-block-the-event-loop
- Deprecaciones de Node: https://nodejs.org/api/deprecations.html
- OWASP Node.js Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html
- Express, mejores prácticas en producción: https://expressjs.com/en/advanced/best-practice-security.html
- Node.js Best Practices: https://github.com/goldbergyoni/nodebestpractices
- ESLint, reglas: https://eslint.org/docs/latest/rules/
- eslint-plugin-security: https://github.com/eslint-community/eslint-plugin-security
- Biome, complejidad cognitiva: https://biomejs.dev/linter/rules/no-excessive-cognitive-complexity/
- Spracklen et al., "We Have a Package for You!" (2024): https://arxiv.org/abs/2406.10279
- Pearce et al., "Asleep at the Keyboard?" (2021): https://arxiv.org/abs/2108.09293
- Wang et al., Self-Consistency (2022): https://arxiv.org/abs/2203.11171
- Aider, atribución en Git: https://aider.chat/docs/git.html