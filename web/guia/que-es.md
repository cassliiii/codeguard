# Qué es CodeGuard

CodeGuard es un conjunto de agentes y reglas que revisa código **JavaScript y Node.js backend** y responde tres preguntas, siempre con evidencia:

1. **¿Fue generado con IA?** Una probabilidad con las señales que la sostienen, nunca un veredicto.
2. **¿Tiene errores?** Fallos de lógica y vulnerabilidades, clasificados con OWASP Top 10:2025 y CWE.
3. **¿Tiene malas prácticas?** Problemas de mantenibilidad medidos contra umbrales con fuente.

Cada hallazgo incluye archivo, línea, fragmento, fuente y confianza. Sin esos cuatro datos, no se reporta.

## El problema que resuelve

El código generado con IA se integra cada vez más rápido y las revisiones humanas no escalan. Los estudios muestran que estos asistentes pueden inventar paquetes que no existen (21,3 % en JavaScript en un estudio de 2024) y producir código vulnerable con frecuencia. Un revisor cansado puede pasar por alto ambos casos. CodeGuard aporta una primera revisión sistemática, trazable y repetible.

## Qué hace y qué no hace

| Hace | No hace |
| --- | --- |
| Revisa archivos, carpetas, commits y pull requests | Ejecutar el código auditado |
| Combina reportes de Semgrep, ESLint y npm audit con análisis propio | Probar autoría ni identificar personas |
| Explica cada hallazgo y sugiere la corrección | Aplicar correcciones por su cuenta |
| Declara lo que no pudo verificar | Reemplazar la revisión humana |
| Funciona con o sin licencia de Copilot | Cubrir lenguajes distintos de JavaScript y Node (TypeScript se trata como JavaScript) |

## Para quién es

- **Equipos de desarrollo** que quieren una revisión previa antes del pull request.
- **Líderes técnicos** que necesitan criterios explícitos y auditables, no opiniones.
- **Cursos y laboratorios** que enseñan calidad de software y uso responsable de IA.

## Principios de diseño

- **Evidencia primero.** Sin archivo, línea, fuente y confianza no hay hallazgo.
- **Una sola fuente de reglas.** Los agentes aplican `knowledge/`; no definen reglas propias.
- **Honestidad sobre la incertidumbre.** Lo no verificado se marca como tal y su confianza baja.
- **La procedencia IA es una probabilidad.** Máximo 90 % y sin acusar a personas.
- **Replicable.** Cualquier equipo puede instalarlo, editar sus estándares y validar que funciona.
