<div align="center">

<img src="web/public/logo.svg" alt="Logo de CodeGuard" width="110" />

# CodeGuard

**Auditoría de código JavaScript y Node.js con evidencia: procedencia IA, errores y malas prácticas.**

[Documentación](https://cassliiii.github.io/codeguard/) · [Inicio rápido](https://cassliiii.github.io/codeguard/guia/inicio-rapido) · [Criterios técnicos](https://cassliiii.github.io/codeguard/criterios/procedencia-ia)

</div>

## Qué es

CodeGuard es un conjunto de agentes de GitHub Copilot escritos en Markdown (`.github/agents`) que revisan código y entregan un informe con semáforo (rojo, ámbar, verde). Un orquestador coordina tres agentes especializados:

| Agente | Responde |
| --- | --- |
| `codeguard-procedencia-ia` | ¿Qué probabilidad hay de que el código sea generado con IA? |
| `codeguard-errores` | ¿Qué errores y vulnerabilidades tiene? |
| `codeguard-malas-practicas` | ¿Qué problemas de mantenibilidad tiene? |

Las reglas no están dentro de los agentes: viven en `knowledge/`, con fuente y versión (OF oficial, ES estudio, CP criterio propio). Cada equipo puede editarlas sin tocar los agentes.

CodeGuard no emite veredictos. Estima probabilidades, muestra la evidencia y declara sus límites. Si una hipótesis es débil, aparece como observación y no cambia el semáforo.

## Elige cómo usarlo

Las reglas son las mismas en las tres rutas. Cambia la herramienta que las ejecuta.

| | Ruta 1: sin licencia de IA | Ruta 2: cualquier asistente de IA | Ruta 3: agentes de Copilot |
| --- | --- | --- | --- |
| Requiere | Node.js y Git | Un chat de IA que acepte archivos | Copilot con agentes personalizados, en VS Code |
| Obtienes | Reportes de ESLint, Semgrep y npm audit | Los tres análisis con un prompt | Versión completa, informe guardado |
| Procedencia IA | No | Sí | Sí |
| Cómo | `.\scripts\analizar.ps1` | Pegar `docs/PROMPT.md` | `revisa src/pagos.js` |

Además hay dos **modos de ejecución** (rutas 2 y 3): **rápido** (una pasada, por defecto) y **verificado** (tres pasadas independientes, mide la estabilidad del resultado). Más detalle en la [documentación](https://cassliiii.github.io/codeguard/guia/rapido-y-verificado).

## Inicio rápido

```bash
git clone https://github.com/cassliiii/codeguard.git
cd codeguard
npm install
npm test            # debe mostrar 8 pruebas pasando
```

Genera los reportes de herramientas (PowerShell):

```powershell
.\scripts\analizar.ps1
```

Luego, en VS Code con Copilot, selecciona el agente `codeguard` en el chat y escribe:

```text
revisa casos-prueba/pagos.js
```

El informe queda en `informes/`. Para el MCP de GitHub (historial de PR y commits) crea `.vscode/mcp.json` como indica la [guía de instalación](https://cassliiii.github.io/codeguard/guia/instalacion).

## Estructura

```text
codeguard/
├─ .github/
│  ├─ agents/                 # orquestador y tres agentes (*.agent.md)
│  ├─ workflows/              # despliegue de la web y análisis en PR
│  └─ pull_request_template.md
├─ knowledge/                 # única fuente de reglas
├─ specs/                     # contratos para calificar los informes
├─ casos-prueba/              # caso con errores sembrados y caso limpio
├─ scripts/analizar.ps1       # genera reportes/
├─ reportes/                  # salida de herramientas (no se versiona)
├─ informes/                  # informes de CodeGuard
├─ docs/                      # PROMPT.md y guías
├─ web/                       # sitio de documentación (VitePress)
├─ eslint.config.js
└─ package.json
```

## Documentación local

```bash
cd web
npm install
npm run dev        # http://localhost:5173/codeguard/
```

El sitio se publica solo en GitHub Pages con cada push a `main`.

## Declaración de uso de IA

Este proyecto se desarrolló con apoyo de asistentes de IA. Todo el código y las reglas fueron revisados y validados por la autora con casos de prueba incluidos en el repositorio (`casos-prueba/` y `specs/`). Los cambios se declaran en cada pull request (EST-23).

## Límites

- Los resultados son estimaciones con evidencia, no veredictos ni garantía de cero falsos positivos.
- Semgrep puede no funcionar en Windows nativo; usa Docker si falla.
- El modo verificado mide estabilidad, no corrección: un sesgo sistemático se repite en las tres pasadas.
- Copilot Free: no se verificó que admita agentes personalizados.

## Créditos

Proyecto académico. Universidad Nacional de Ingeniería (UNI), Facultad de Ingeniería Industrial y de Sistemas (FIIS).

- Autora: TU_NOMBRE_COMPLETO
- Curso: NOMBRE_DEL_CURSO, ciclo CICLO
- Profesor: NOMBRE_DEL_PROFESOR

## Licencia

Agrega un archivo `LICENSE` (por ejemplo MIT) y actualiza esta sección.
