# Hoja de ruta

CodeGuard avanza por fases. Cada fase se apoya en la anterior y no obliga a cambiar el núcleo.

| Fase | Objetivo | Estado |
| --- | --- | --- |
| 0. Laboratorio | Orquestador, tres agentes, base de conocimiento, casos de prueba y MCP de GitHub | Hecha |
| 1. Equipo | Evidencia automática en pull requests (Semgrep, ESLint, npm audit), plantilla de PR, documentación y guía de usuario | En curso |
| 2. Herramientas locales | MCP local para consultas deterministas (por ejemplo verificar paquetes), specs conectadas a un evaluador y una propuesta de evaluación en Azure AI Foundry | Prevista |
| 3. Organización | Estándares compartidos entre equipos, métricas y calibración de pesos con datos propios | Prevista |
| 4. Más allá del código | Otros artefactos: infraestructura, documentos y pruebas | Idea |

## Fase 1: lo que ya existe

- Reportes automáticos de ESLint, npm audit y Semgrep con `scripts/analizar.ps1`.
- Plantilla de pull request con la declaración de uso de IA (EST-23).
- Casos de prueba, specs generales y guía de validación.
- Esta documentación.

## Pendiente en la fase 1

- Probar el workflow de análisis en un pull request real.
- Publicar un comentario automático en el PR con el resumen de los reportes.
- Validar con un tercer caso de otro dominio.

## Fase 2: por qué un MCP local

Hoy el modelo decide cómo verificar un paquete o contar líneas. Un MCP local permitiría que esas comprobaciones sean deterministas: consultar el registro de npm, medir complejidad o leer reportes sin depender del criterio del modelo. Reduce tokens, tiempo y variabilidad.

::: info Nota
Las fases 2 a 4 son una hoja de ruta, no funciones disponibles. Antes de citar nombres de productos externos, verifica su estado actual.
:::
