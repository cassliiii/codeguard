# Cómo funciona

<FlowDiagram />

![Arquitectura de CodeGuard](/arquitectura.svg)

## El flujo en cinco pasos

1. **Captura.** El orquestador recibe el alcance (archivo, carpeta, PR o commit). Para PR y commits lee el historial con el MCP de GitHub. Aplica las exclusiones por defecto (`node_modules`, `dist`, código generado).
2. **Evidencia.** Lee los reportes de `reportes/`: Semgrep, ESLint y npm audit. Son pistas, no veredictos: cada alerta se confirma o se descarta con motivo.
3. **Análisis.** Delega en tres agentes especializados, cada uno con su archivo de conocimiento.
4. **Verificación.** Valida que cada ID citado exista en `knowledge/`, elimina duplicados entre errores y malas prácticas y calcula el semáforo. En modo verificado repite el análisis tres veces.
5. **Informe.** Guarda un único archivo Markdown en `informes/`.

## Las capas

| Capa | Responsabilidad | Herramientas |
| --- | --- | --- |
| 1. Captura | Obtener el código y su historial | MCP de GitHub, archivos locales |
| 2. Evidencia | Hechos objetivos antes del juicio | Semgrep, ESLint, npm audit, consulta al registro de npm |
| 3. Agentes | Interpretar y clasificar | Orquestador y tres agentes |
| 4. Verificación | Reducir ruido y errores | Validación de IDs, deduplicación, modo verificado |
| 5. Informe y aprendizaje | Dejar rastro y mejorar | Informe en Markdown, registro de cambios, casos de prueba |

## Los agentes

| Agente | Pregunta que responde | Fuente de reglas |
| --- | --- | --- |
| `codeguard` (orquestador) | Coordina, consolida y decide el semáforo | Todos los archivos de `knowledge/` |
| `codeguard-procedencia-ia` | ¿Qué probabilidad hay de que sea código generado con IA? | `senales-codigo-ia.md` |
| `codeguard-errores` | ¿Qué errores y vulnerabilidades tiene? | `owasp-top10.md` y `estandares-empresa.md` |
| `codeguard-malas-practicas` | ¿Qué problemas de mantenibilidad tiene? | `clean-code.md` y `estandares-empresa.md` |

Los agentes se pueden usar por separado o a través del orquestador.

## Por qué las reglas viven en `knowledge/`

Si las reglas estuvieran dentro de los agentes, cada cambio de estándar exigiría reescribir prompts y volver a probar todo. Al separarlas, el procedimiento (qué hacer) queda en los agentes y el criterio (qué es un error, qué umbral aplica) queda en archivos versionados que cualquier equipo puede editar.

## Modo rápido y modo verificado

Resumen. El detalle está en [Modo rápido y verificado](/guia/rapido-y-verificado).

| Modo | Cómo funciona | Cuándo usarlo |
| --- | --- | --- |
| Rápido (por defecto) | Una pasada por agente | Revisión diaria y pull requests |
| Verificado | Tres pasadas independientes por agente; los hallazgos se emparejan por archivo, línea y categoría | Cambios críticos o cuando importa medir la estabilidad |

En modo verificado, el acuerdo entre pasadas mide **estabilidad, no corrección**. Un hallazgo que aparece 3 de 3 veces mantiene su confianza propia, sin subirla. Con 2 de 3 la baja un nivel y con 1 de 3 pasa a "No confirmados". Un error sistemático se repetiría en las tres pasadas; por eso el acuerdo no se trata como certeza.

## Qué significa la confianza

| Confianza | Significado |
| --- | --- |
| Alta | El patrón y el camino del dato son visibles en el código revisado |
| Media | El patrón es visible y el camino del dato se infiere |
| Baja | Depende de supuestos o de algo no verificado; se muestra como observación |
