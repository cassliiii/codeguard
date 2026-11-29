# CodeGuard: modos de uso según licencia

Las reglas están en `knowledge/` y son las mismas en todos los modos. Cambia solo cómo se ejecutan.

| Modo | Requiere | Qué obtienes | Limitaciones |
| --- | --- | --- | --- |
| 1. Automático sin IA | Cuenta de GitHub (gratis) | Semgrep, ESLint (`eslint-plugin-security`) y `npm audit` en CI o con `scripts/analizar.ps1`; reportes en `reportes/` | Cubre errores y parte de las malas prácticas; no estima procedencia IA |
| 2. Prompt en cualquier asistente | Cualquier chat con IA (o Copilot Free, a verificar sus cuotas) | Los tres análisis con `docs/PROMPT.md` y los archivos de `knowledge/` | Sin subagentes, sin guardado automático, paquetes "no verificado" si no hay navegación |
| 3. Agentes de Copilot en VS Code | Copilot con agentes personalizados y MCP de GitHub | Orquestador, 3 agentes, historial vía MCP, informe guardado en `informes/` y modo verificado | Subagentes solo en VS Code local; cada persona inicia sesión del MCP |

## Recomendación
Usar el modo 1 en cada pull request (barato y determinista), y el modo 3 o 2 para la lectura con criterio. Los reportes del modo 1 alimentan a los agentes del modo 2 y 3.

## Dónde mirar
- Reglas y fuentes: `knowledge/` y `docs/fundamentos-y-fuentes.md`.
- Procedimiento: `.github/agents/`.
- Prompt para otros asistentes: `docs/PROMPT.md`.