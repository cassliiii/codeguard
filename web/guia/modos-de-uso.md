# Cómo usarlo según tu licencia

<ModesSection />

Las reglas son las mismas en las tres rutas. Cambia la herramienta que las ejecuta y, con ella, lo que se obtiene. No confundas las **rutas** (según tu licencia) con los **modos de ejecución** rápido y verificado, que se explican en [Modo rápido y verificado](/guia/rapido-y-verificado) y valen para las rutas 2 y 3.

| | 1. Sin licencia de IA | 2. Cualquier asistente de IA | 3. Agentes de Copilot |
| --- | --- | --- | --- |
| Requiere | Solo Node y Git | Un chat con IA que acepte archivos | Copilot con agentes personalizados y VS Code |
| Qué obtienes | Reportes de ESLint, Semgrep y npm audit | Los tres análisis con un único prompt | Orquestador, tres agentes, historial por MCP e informe guardado |
| Procedencia IA | No | Sí | Sí |
| Subagentes | No aplica | No: un solo asistente hace los tres análisis | Sí (VS Code local) |
| Guardado del informe | Archivos JSON en `reportes/` | Lo guardas tú en `informes/` | Automático en `informes/` |
| Consulta a npm | `npm view` manual | Solo si el asistente navega | Con la herramienta de web activa |
| Costo | Gratuito | Según tu asistente | Según tu plan de Copilot |

::: tip Copilot Free
La versión gratuita de Copilot puede servir para el ruta 2 o, si admite agentes personalizados, para el ruta 3. No se verificó si incluye esa función ni qué cuota tiene: confírmalo en la documentación de GitHub antes de planificar el uso. El modo verificado triplica el consumo.
:::

## Ruta 1: sin licencia de IA

Ideal para equipos que solo quieren evidencia objetiva y automatizable.

```powershell
npm install
.\scripts\analizar.ps1
```

<TerminalDemo name="analizar" />

Resultado: `reportes/eslint.json`, `reportes/npm-audit.json` y, si hay Semgrep o Docker, `reportes/semgrep.json`. Cubre errores y parte de las malas prácticas con los mismos umbrales de `knowledge/`. No estima procedencia IA.

## Ruta 2: cualquier asistente de IA

1. Abre un chat nuevo.
2. Adjunta `knowledge/` (cuatro archivos), el código a revisar y `package.json`. Si ya corriste el ruta 1, adjunta también `reportes/semgrep.json`.
3. Pega el prompt de `docs/PROMPT.md`.
4. Guarda la respuesta en `informes/informe-<archivo>-<fecha>.md`.

Es el modo más portable. Pierde los subagentes, el guardado automático y la lectura del repositorio.

## Ruta 3: agentes de Copilot en VS Code

Es la versión completa. Selecciona el agente `codeguard` en el selector de agentes del chat y escribe:

```text
revisa src/pagos.js
```

El orquestador lee el repositorio, los reportes y el historial, y guarda el informe. Los subagentes funcionan en VS Code local. El MCP de GitHub exige que cada persona inicie sesión en su equipo.

## Cómo elegir

- ¿Solo necesitas detectar problemas objetivos en CI? **Ruta 1**.
- ¿Tu equipo no tiene licencias pero quieres la lectura con criterio? **Ruta 2**.
- ¿Tu equipo tiene Copilot? **Ruta 3**, y deja el ruta 1 en el pipeline de pull requests para alimentarlo con reportes.

::: info Recomendación
Las rutas se combinan. Los reportes del ruta 1 mejoran los resultados de las rutas 2 y 3, porque convierten parte del trabajo en hechos objetivos.
:::
