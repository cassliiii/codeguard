# Informe CodeGuard
Alcance: `casos-prueba/utils.js` | Fecha: 2026-11-29 | Evidencia de herramientas: Semgrep (`reportes/semgrep.json`), ESLint (`reportes/eslint.json`), npm audit (`reportes/npm-audit.json`), documentación actual de Node.js e historial Git consultado por el agente
Base de conocimientos: `knowledge/owasp-top10.md` v2.0; `knowledge/estandares-empresa.md` v2.0; `knowledge/clean-code.md` v2.0; `knowledge/senales-codigo-ia.md` v2.0
Contexto Node: `package.json` identifica `codeguard` 2.0.0, CommonJS por defecto y no declara `engines`; incluye scripts de test y lint, con ESLint en dependencias de desarrollo. `utils.js` usa `node:crypto`, exporta seis funciones y no importa paquetes npm externos.
Modo: rápido

## Resumen
Semáforo: ÁMBAR — se reporta un posible resultado incorrecto si `promedio` recibe elementos que no son números finitos; los llamadores no se revisaron.
Procedencia IA: 0 % — improbable, confianza baja | Errores: 1 (1 media) | Malas prácticas: 0
Hallazgos descartados: 0
Alertas de Semgrep: 1 recibida, 0 confirmadas, 0 descartadas para este alcance. La única alerta corresponde a `pagos.js`, fuera del alcance solicitado.
ESLint: 0 mensajes para `utils.js`; los mensajes del reporte corresponden a `pagos.js`. npm audit informa 0 vulnerabilidades.
Acuerdo entre pasadas: no aplica

## 1. Procedencia IA
**Puntaje estimado: 0 % — improbable, confianza baja.** Cálculo: `max(0, SIG-09 (+4) + SIG-10 (+3) - CTR-01 (5) - CTR-05 (5) - CTR-06 (5)) = 0`. CTR-06 anula las señales SIG-09 y SIG-10; el mínimo permitido es 0.

| ID | Señal | Archivo:línea | Evidencia | Peso | Referencia cruzada |
| --- | --- | --- | --- | ---: | --- |
| SIG-09 | Comentarios que repiten lo que hace el código | `casos-prueba/utils.js:33, 38, 50, 58, 62, 68` | Algunos JSDoc describen brevemente el comportamiento de comparación, tokens y consulta. | +4 bruto; 0 efectivo por CTR-06 | No aplica |
| SIG-10 | JSDoc uniforme | `casos-prueba/utils.js:9-14, 19-25, 32-39, 41-47, 49-59, 61-70` | Las seis funciones tienen JSDoc; el estándar EST-21 anula esta señal en el cálculo. | +3 bruto; 0 efectivo por CTR-06 | No aplica |
| CTR-01 | ESLint configurado | `package.json:5-9` | El proyecto tiene una dependencia ESLint y un script de lint. | −5 | Contraseñal |
| CTR-05 | Contexto local en comentario | `casos-prueba/utils.js:6` | El comentario contextualiza el umbral en soles y céntimos para revisión financiera. | −5 | Contraseñal |
| CTR-06 | Estándar que exige JSDoc | `knowledge/estandares-empresa.md` — EST-21 | El estándar pide JSDoc en funciones públicas y las seis funciones del módulo están documentadas. | −5; anula SIG-09 y SIG-10 | Contraseñal |

Señales buscadas y no encontradas: SIG-01, SIG-02, SIG-03, SIG-04, SIG-05, SIG-06, SIG-07, SIG-08, SIG-11, SIG-12, SIG-13, SIG-14, CTR-02, CTR-03 y CTR-04. DEC-01 no se encontró en el commit revisado; DEC-02 no se pudo verificar porque el cuerpo de la respuesta del PR no estaba disponible. Las APIs `crypto.randomUUID()` y `crypto.timingSafeEqual()` aparecen en la documentación actual de Node; la versión objetivo del proyecto no puede confirmarse por falta de `engines`.

La estimación es probabilística y se refiere al archivo completo; no prueba autoría.

## 2. Errores

| ID | Severidad | Clasificación | Archivo:línea | Evidencia | Fuente | Confianza | Acción sugerida |
| --- | --- | --- | --- | --- | --- | --- | --- |
| E-01 | Media | OWASP A10:2025 / CWE-369, CWE-129 (aprox.) | `casos-prueba/utils.js:16` | `valores.reduce((acc, v) => acc + v, 0) / valores.length` comprueba que la entrada sea un arreglo no vacío, pero no valida que sus elementos sean números finitos; elementos inválidos pueden producir concatenación o `NaN`. No verificado: no se revisaron los llamadores. | `ERR-32`; análisis del código | Baja — no verificado | Comprobar que todos los elementos sean números finitos y definir cómo responder ante entradas inválidas. |

## 3. Malas prácticas
Sin hallazgos sustentados de mantenibilidad en el archivo revisado.

## No confirmados
No aplica en modo rápido.

## Acciones priorizadas
1. Validar los elementos de `promedio` antes de sumarlos y definir el comportamiento de entradas inválidas.
2. Declarar la versión objetivo de Node en `package.json` para que la compatibilidad de las APIs pueda verificarse contra un runtime concreto.

## Limitaciones
No se ejecutó el código ni se revisaron sus llamadores. Semgrep contiene una alerta para `pagos.js`, no aplicable a este archivo; ESLint no reporta mensajes para `utils.js`. npm audit indica 0 vulnerabilidades, pero sus metadatos de dependencias de producción no coinciden con los manifests, por lo que el resultado no confirma por sí solo el estado de dependencias de producción. No hay `engines` declarado para verificar la versión objetivo de Node. La declaración de uso de IA en el cuerpo del PR no pudo verificarse.
