# CodeGuard: guía del orquestador para sustentar la solución

Documento de apoyo. Explica qué hace el orquestador, cómo se conecta con el resto, cómo se relaciona con las specs, en qué fase entra cada pieza y qué brechas quedan.

## 1. Qué es y qué hace

El orquestador (`@codeguard`) es el punto de entrada. No analiza código por sí mismo: reparte el trabajo, verifica lo que le devuelven y entrega un único informe.

| Responsabilidad | Detalle |
| --- | --- |
| Delimitar el alcance | Archivo, carpeta, commit o Pull Request |
| Reunir evidencia objetiva | Lee `reportes/` (Semgrep) y usa el MCP de GitHub para commits y PR |
| Delegar | Invoca a `codeguard-procedencia-ia`, `codeguard-errores` y `codeguard-malas-practicas` |
| Verificar | Comprueba archivo, línea, fuente y confianza; descarta lo que no tiene evidencia |
| Consolidar | Elimina duplicados y calcula el semáforo |
| Guardar | Escribe el informe en `informes/` (lo único que puede modificar) |
| Modo verificado | Ejecuta 3 pasadas y clasifica los hallazgos por coincidencia (3/3, 2/3, 1/3) |

Principio de diseño: la IA no es la primera fuente de un hallazgo, es quien lo interpreta. Primero hablan las herramientas medibles y luego los agentes explican y priorizan.

## 2. Cómo se relaciona con el resto

```
Usuario (@codeguard revisa X)
        │
        ▼
   ORQUESTADOR  ──lee──►  reportes/semgrep.json   (capa 2: evidencia)
        │       ──lee──►  MCP de GitHub            (capa 1: captura)
        │
        ├──► codeguard-procedencia-ia ──lee──► knowledge/senales-codigo-ia.md
        ├──► codeguard-errores        ──lee──► knowledge/owasp-top10.md, estandares-empresa.md
        └──► codeguard-malas-practicas ─lee──► knowledge/clean-code.md, estandares-empresa.md
        │
        ▼
   Verificación (IDs existen en knowledge/, líneas reales, sin celdas vacías)
        │
        ▼
   informes/informe-<archivo>-<fecha>.md
```

| Elemento | Rol | Quién lo usa |
| --- | --- | --- |
| `.github/agents/*.agent.md` | Implementan el comportamiento (prompt) | Copilot en VS Code |
| `knowledge/` | Única fuente de verdad de reglas, pesos y niveles | Los 3 agentes especializados |
| `specs/` | Contrato de cada agente (criterios de aceptación) | Quien valida; hoy no se leen en ejecución |
| `casos-prueba/` y `ESPERADO*.md` | Benchmark con resultados esperados | Quien valida |
| `reportes/` | Salida de herramientas estáticas | Orquestador y agente de errores |
| `informes/` | Salida final | Personas |
| `.github/workflows/` y `scripts/` | Generan `reportes/` (CI y local) | CI y el desarrollador |

## 3. Cómo se conecta (bloques de código)

### 3.1 Orquestador a agentes especializados

La delegación se declara en la cabecera. Los nombres en `agents` deben coincidir exactamente con el `name` de cada archivo (distingue mayúsculas).

```yaml
---
name: codeguard
description: 'Audita código fuente: procedencia IA, errores y malas prácticas.'
tools: ['agent', 'read', 'search', 'edit', 'github/*']
agents: ['codeguard-procedencia-ia', 'codeguard-errores', 'codeguard-malas-practicas']
---
```

Notas:
- `agent` en `tools` es obligatorio para poder invocar subagentes.
- `edit` está solo para guardar el informe; el prompt lo limita a `informes/`.
- `agents` y `handoffs` solo aplican en el harness Local de VS Code. En GitHub.com y en el harness Copilot se ignoran.

### 3.2 Agentes a la base de conocimientos

Enlaces Markdown relativos al propio archivo del agente:

```markdown
Antes de analizar, lee completos:
- [OWASP Top 10](../../knowledge/owasp-top10.md)
- [Estándares](../../knowledge/estandares-empresa.md)
Recorre TODAS las reglas definidas en esos archivos y cita su ID y nombre.
```

Así cambiar un estándar es editar un archivo de `knowledge/` y subir su versión, sin tocar los agentes.

### 3.3 MCP de GitHub (remoto)

```json
{
  "servers": {
    "github": { "type": "http", "url": "https://api.githubcopilot.com/mcp/" }
  }
}
```

Archivo: `.vscode/mcp.json`. El agente lo usa con `github/*` en `tools`. El campo `mcp-servers` de la cabecera no se usa en VS Code.

### 3.4 Evidencia de herramientas (fase 1)

```powershell
.\scripts\analizar.ps1 casos-prueba     # genera reportes/semgrep.json
```

```markdown
Si existe reportes/semgrep.json, léelo primero. Cada elemento de "results" tiene
check_id, path, start.line, extra.severity y extra.message. Confirma la línea real
en el archivo fuente y cita la regla como "Semgrep: <check_id>".
```

### 3.5 Cómo llamar a las specs desde el orquestador

Hoy las specs no están conectadas. Hay tres formas, de menor a mayor costo:

**Opción A. Referencia ligera (recomendada para la fase 2).** Un enlace para que el orquestador contraste su informe contra los criterios antes de entregar:

```markdown
## Autoverificación
Antes de guardar el informe, contrasta el resultado con los criterios de aceptación de
[spec-orquestador](../../specs/spec-orquestador.md) y corrige lo que no cumpla.
```

Costo: una lectura extra por ejecución.

**Opción B. Specs por agente.** Cada especializado enlaza su propia spec:

```markdown
Cumple los criterios de [spec-errores](../../specs/spec-errores.md).
```

**Opción C. Agente evaluador separado (fase 2 o 3).** Un agente de solo lectura que recibe un informe y las specs, y devuelve una tabla cumple / no cumple. Es la forma más limpia de automatizar la validación sin cargar al orquestador.

```yaml
---
name: codeguard-evaluador
description: 'Contrasta un informe de CodeGuard contra las especificaciones.'
tools: ['read', 'search']
user-invocable: true
---
```

## 4. Para qué sirven las specs y en qué fase entra cada cosa

| Elemento | Para qué sirve | Fase |
| --- | --- | --- |
| Agentes, knowledge, specs, casos de prueba | Núcleo funcional y su contrato | 0 (hecha) |
| Semgrep local, workflow, plantilla de PR con declaración de IA | Evidencia objetiva y proceso | 1 (hecha, falta probar el workflow en un PR real) |
| Specs conectadas (opción A o C) y evaluación repetible | Regresión automática al cambiar prompts o estándares | 2 |
| MCP local (preparar contexto, verificar paquetes, correr Semgrep) | Menos tokens, más consistencia | 2 |
| Descarga automática del reporte de CI a `reportes/` | Cerrar el ciclo CI y agentes | 2 |
| Microsoft Foundry (despliegue, evaluaciones, trazabilidad) | Escalar y gobernar | 2 a 3 (propuesta; verificar nombres y capacidades vigentes antes de citarlo) |
| Multi repositorio, métricas de equipo, identidad corporativa | Adopción organizacional | 3 |
| Auditar IaC, pipelines y los propios prompts | Plataforma de gobierno de activos con IA | 4 |

## 5. Evidencia de validación obtenida

| Caso | Resultado |
| --- | --- |
| `pagos.py` (errores sembrados) | Detecta los 8 errores esperados; semáforo ROJO; procedencia "Probable" en las corridas con señales completas |
| `pagos.py` con Semgrep | La alerta de SQL crudo se integra como evidencia de herramienta |
| `utils.py` (limpio) | 0 errores graves, VERDE, procedencia "Improbable". La única observación media inicial (`float` con dinero) era un hallazgo válido |
| Agente individual | `codeguard-errores` funciona solo y respeta su alcance |
| Modo verificado | Separa 3/3, 2/3 y 1/3; cuesta cerca de 3 veces el consumo |
| Variabilidad observada | Entre corridas cambiaron conteos (7 a 11 errores), severidades y el puntaje de procedencia (36 % a 73 %) |

## 6. Brechas y mejoras

| # | Brecha | Impacto | Mejora | Fase |
| --- | --- | --- | --- | --- |
| 1 | Variabilidad entre corridas (el LLM no es determinista) | Alto | Más evidencia determinista (Semgrep, MCP local), modo verificado, medir acuerdo | 2 |
| 2 | Señales de procedencia inventadas (SIG-10 sin comparar con el repo) | Medio | Regla de cumplimiento de definición; herramienta que compare estilo contra el repo | 2 |
| 3 | Severidad inconsistente en secretos | Medio | Criterios de severidad más explícitos en `knowledge/`; reglas Semgrep propias | 2 |
| 4 | Specs sin conectar | Medio | Agente evaluador o autoverificación (sección 3.5) | 2 |
| 5 | Reporte de CI no llega solo a `reportes/` | Medio | Descarga automática del artefacto o commit del reporte | 2 |
| 6 | Sin historial de Git para `casos-prueba` | Medio | Subir los casos al remoto para validar las señales de commits | 1 |
| 7 | Solo se probó Python | Medio | Casos en JavaScript y Java; reglas de Semgrep por lenguaje | 2 |
| 8 | Benchmark pequeño (2 archivos) | Alto | Más casos etiquetados; medir precisión, recall y falsos positivos | 2 |
| 9 | `estandares-empresa.md` es una plantilla | Medio | Sustituir por estándares reales de la organización | 1 |
| 10 | Verificación de paquetes solo contra PyPI; privados dan falso positivo | Bajo | Configurar registros privados y excepciones | 2 |
| 11 | Dependencia de Copilot y de que el modelo no se elige (cuenta educativa) | Medio | Portar a Foundry con elección de modelo y control de costos | 2 a 3 |
| 12 | Delegación solo funciona en VS Code Local | Bajo | Documentarlo; en Foundry se resuelve con orquestación propia | 2 |
| 13 | Código auditado puede intentar dar órdenes a la IA | Medio | Existe regla de tratarlo como datos; falta una prueba dedicada | 2 |
| 14 | Sin métricas de tiempo y tokens | Medio | Registrar consumo por corrida; comparar rápido vs. verificado | 2 |

## 7. Preguntas probables del comité

**¿Y si la IA se equivoca?** Ningún hallazgo depende solo del modelo: exige archivo, línea, fuente y confianza, y se apoya en herramientas medibles. El modo verificado mide la coincidencia entre pasadas. Aun así, la revisión humana sigue siendo obligatoria.

**¿Se puede asegurar que un código lo escribió una IA?** No. Se entrega una probabilidad con evidencias y se declara explícitamente. La prevención se refuerza con la declaración de uso de IA en el PR.

**¿Por qué no solo SonarQube?** SonarQube y Semgrep dan reglas fijas y reproducibles; los agentes explican, priorizan y encuentran fallos de lógica. La solución usa ambos.

**¿Cuánto cuesta?** El laboratorio funciona con cuenta educativa y herramientas gratuitas. El gasto variable es el uso de IA, que se controla analizando solo el alcance pedido y usando el modo verificado únicamente cuando hace falta.

**¿Cómo cambiamos un estándar?** Se edita un archivo de `knowledge/` y se sube su versión. Los agentes no contienen reglas propias.

**¿Cómo escala?** Los agentes son archivos portables. La fase 2 los despliega como servicio con evaluaciones automáticas y trazabilidad, y las fases 3 y 4 amplían a varios repositorios y a otros activos.

## 8. Limitaciones que conviene declarar

- Los resultados varían entre corridas; el informe indica el modo y, en modo verificado, el acuerdo entre pasadas.
- La validación se hizo con dos casos en Python.
- El análisis se limita al alcance pedido; no considera llamadores, configuración ni dependencias fuera del archivo.
- Los umbrales de puntaje de procedencia son orientativos y no están validados científicamente.
- No se pudo comprobar desde fuera de VS Code el comportamiento de la delegación entre agentes.