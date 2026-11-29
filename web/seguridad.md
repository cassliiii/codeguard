# Seguridad y privacidad

## Qué datos viajan

Cuando usas un asistente de IA (Copilot u otro), el código que revisas se envía a ese servicio. Antes de usar CodeGuard con código de tu organización, confirma qué política de datos aplica a tu licencia y si el código puede salir de tus sistemas.

| Modo | Qué se envía y adónde |
| --- | --- |
| 1. Sin licencia de IA | Nada sale de tu equipo, salvo la consulta opcional al registro de npm y la descarga de reglas de Semgrep |
| 2. Cualquier asistente | El código y los archivos de `knowledge/` que adjuntes, al servicio que elijas |
| 3. Agentes de Copilot | El código y los reportes, al servicio de Copilot, y el historial mediante el MCP de GitHub |

## Secretos

- Los agentes enmascaran los secretos: primeros 4 caracteres seguidos de "…". Nunca copian el valor completo.
- Si CodeGuard detecta un secreto real, **rótalo** aunque lo borres del código: seguirá en el historial de Git.
- No pegues `.env` ni credenciales en un asistente.

## Informes

Los informes pueden incluir fragmentos de código. Decide según tu política si `informes/` se versiona o se añade a `.gitignore`. No publiques informes de repositorios privados.

## Permisos de los agentes

| Agente | Herramientas | Qué puede escribir |
| --- | --- | --- |
| `codeguard` | agent, read, search, edit, github | Solo `informes/informe-<archivo>-<fecha>.md` |
| `codeguard-errores` | read, search | Nada |
| `codeguard-malas-practicas` | read, search | Nada |
| `codeguard-procedencia-ia` | read, search, web, github | Nada |

Ningún agente ejecuta el código auditado ni aplica correcciones.

## El MCP de GitHub

Se conecta al servicio remoto de GitHub con OAuth. Cada persona autoriza con su cuenta y el acceso depende de sus permisos. Si tu organización restringe aplicaciones, un administrador debe aprobarlo.

## Uso responsable

- La procedencia IA es una probabilidad. **No es prueba de autoría** ni base para sanciones.
- Declarar el uso de IA no es una falta. Es una práctica de transparencia (EST-23).
- El código generado con IA debe revisarse y probarse como si lo hubiera escrito un tercero (EST-24).
- CodeGuard complementa la revisión humana; no la reemplaza.

## Seguridad de este sitio

La documentación es un sitio estático alojado en GitHub Pages: no tiene servidor, formularios ni credenciales. Los ejemplos usan solo los casos de prueba incluidos.
