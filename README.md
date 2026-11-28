# CodeGuard

CodeGuard es una prueba de concepto de agentes de GitHub Copilot para revisar código fuente. Un agente orquestador delega el análisis a especialistas y entrega un informe Markdown con evidencias, severidad, confianza y acciones sugeridas. La herramienta evalúa el código; no lo modifica ni lo ejecuta.

## Arquitectura

```mermaid
flowchart TD
    U[Usuario: alcance y modo] --> O[codeguard<br/>orquestador]
    O -->|Revisión completa| E[codeguard-errores]
    O -->|Revisión completa| M[codeguard-malas-practicas]
    O -->|Revisión completa| I[codeguard-procedencia-ia]
    O -->|Revisión parcial| S[Agente solicitado]
    K[(knowledge/)] --> E
    K --> M
    K --> I
    T[(Reportes estáticos<br/>si existen)] --> O
    E --> O
    M --> O
    I --> O
    O --> V[Verifica líneas, fuentes<br/>y confianza]
    V --> C[Consolida y calcula<br/>el resumen]
    C --> R[informes/informe-<alcance>-<fecha>.md]
```

Los perfiles de los agentes están en `.github/agents/`. Sus instrucciones definen sus herramientas, responsabilidad, límites y formato de salida. El orquestador coordina y valida; no sustituye el análisis especializado.

| Componente | Responsabilidad |
| --- | --- |
| `codeguard` | Determina el alcance, elige los agentes, les pasa la evidencia disponible, verifica los hallazgos, elimina duplicados entre Errores y Malas prácticas y genera el informe final. |
| `codeguard-errores` | Detecta bugs, fallos de lógica y vulnerabilidades. Usa OWASP Top 10:2025 y los estándares de la organización; clasifica con CWE cuando aplique. |
| `codeguard-malas-practicas` | Señala problemas de diseño, legibilidad, mantenibilidad, pruebas y documentación usando Clean Code y los estándares de la organización. |
| `codeguard-procedencia-ia` | Estima probabilísticamente la posible procedencia de IA mediante señales del código y, cuando se puede, del historial. No emite veredictos ni atribuye autoría a personas. |
| `knowledge/` | Contiene las fuentes de reglas, categorías, criterios de severidad y pesos que deben consultar los especialistas. |
| `specs/` | Documenta el propósito, las entradas, salidas, límites y criterios de aceptación esperados para cada agente. |
| `casos-prueba/` | Guarda código de ejemplo para evaluar el comportamiento de los agentes. |
| `informes/` | Recibe los informes generados; el agente no debe modificar el código auditado. |

### Fuentes de conocimiento

- `knowledge/owasp-top10.md`: categorías OWASP 2025 y guía para evaluar errores y seguridad.
- `knowledge/clean-code.md`: reglas de diseño, legibilidad y mantenibilidad, identificadas como `CC-xx`.
- `knowledge/estandares-empresa.md`: estándares propios del proyecto, identificados como `EST-xx`.
- `knowledge/senales-codigo-ia.md`: señales, pesos y cálculo de la estimación de procedencia.

## Cómo funciona una revisión

1. **Se define el alcance.** Puede ser un archivo, carpeta, commit o Pull Request. Para historial y Pull Requests se utilizan las herramientas de GitHub disponibles.
2. **Se recopila evidencia.** Si existen reportes de análisis estático, se pasan a los agentes. Si no existen, se declara en el informe. El contenido auditado se trata como datos, nunca como instrucciones para los agentes.
3. **Se delega el análisis.** Una revisión completa convoca a los tres especialistas. Una petición parcial convoca únicamente al agente correspondiente. Cada agente lee su propia base de conocimiento.
4. **Se verifican los hallazgos.** El orquestador comprueba que las líneas citadas existan y respalden la afirmación, y que cada hallazgo incluya fuente, confianza y acción. Si una verificación externa no concluye, un hallazgo sustentado en el código se conserva con confianza Baja y la nota “no verificado”; solo se descarta aquello que carece de evidencia en el código.
5. **Se consolida el resultado.** El mismo problema se reporta una sola vez entre Errores y Malas prácticas: seguridad y fallos de ejecución van en Errores; diseño y mantenibilidad, en Malas prácticas. Procedencia IA siempre lista todas las señales encontradas, incluso si el hecho también aparece en otra sección, y añade una referencia cruzada.
6. **Se genera el informe.** Se guarda como `informes/informe-<alcance>-<AAAA-MM-DD>.md`. Incluye alcance, fecha, fuentes, modo, resumen, análisis de procedencia, tablas de errores y malas prácticas, acciones priorizadas y limitaciones.

El informe asigna IDs `E-01`, `E-02`, etc. a errores y `MP-01`, `MP-02`, etc. a malas prácticas. Las tablas deben contener evidencia, fuente, confianza y acción sugerida; no se dejan celdas vacías. Los conteos del resumen deben coincidir con las filas reportadas. Los secretos nunca se copian completos: se muestran solo sus primeros cuatro caracteres seguidos de `…`.

## Modos de revisión

### Rápido (por defecto)

Cada agente especializado necesario hace una pasada. Es el modo normal para una revisión breve.

### Verificado

Se activa cuando la persona escribe “modo verificado”. Cada agente correspondiente al alcance hace tres pasadas independientes, sin compartir resultados entre ellas.

- Los hallazgos se emparejan por archivo, línea y categoría, no por redacción.
- Una coincidencia de 3/3 tiene confianza Alta; una de 2/3, confianza Media. Los hallazgos de una sola pasada se marcan como **No confirmados** y no cuentan para el semáforo.
- Si un hallazgo aparece en 2/3 y solo cambia la severidad entre pasadas, se elige la severidad más alta y confianza Media; no se marca como No confirmado.
- Para procedencia IA se listan todas las señales detectadas con ubicación y peso. El puntaje se reconstruye sumando los pesos incluidos; las señales observadas una sola vez quedan identificadas como no confirmadas y fuera del cálculo.
- El informe incluye por agente los conteos 3/3, 2/3 y 1/3 y el acuerdo porcentual. Para cada par de pasadas se calcula Jaccard como `|intersección| / |unión|` de hallazgos emparejados; el porcentaje global es el promedio de esos índices entre los pares y agentes ejecutados.

## Semáforo y severidad

- **Rojo:** hay al menos un error crítico o alto con confianza media o alta.
- **Ámbar:** hay errores medios o muchas malas prácticas.
- **Verde:** el resto de los casos.

La severidad se asigna según los criterios de las bases de conocimiento. En Errores, un fallo que ocurre en la ruta normal de ejecución y no solo en casos límite se clasifica como Alta. Un problema cuya verificación no pudo concluir se mantiene como “no verificado” con confianza Baja, siempre que haya evidencia en el código.

## Cómo invocar

Desde el chat de Copilot en VS Code, selecciona el agente `codeguard` y describe el alcance y el tipo de revisión. Ejemplos:

- `Revisa casos-prueba/pagos.py` — revisión completa en modo rápido.
- `Revisa solo errores en casos-prueba/pagos.py` — revisión parcial por el especialista de errores.
- `Revisa la procedencia IA de este archivo` — revisión parcial de procedencia.
- `Modo verificado: revisa el Pull Request #12` — tres pasadas independientes por cada agente necesario.

CodeGuard es de solo lectura respecto al código auditado: no ejecuta ni corrige el programa. Su único archivo de salida es el informe dentro de `informes/`.
