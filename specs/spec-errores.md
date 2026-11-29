# Especificación: agente de errores (`codeguard-errores`)

Versión 2.1 · JavaScript/Node.js backend · Basada en `knowledge/owasp-top10.md`

## Propósito
Detectar bugs, fallos de lógica y vulnerabilidades, interpretando reportes de herramientas y sumando análisis propio.

## Entradas
- Alcance recibido del orquestador y contexto Node (`package.json`, lockfile, framework).
- `knowledge/owasp-top10.md` y `knowledge/estandares-empresa.md`.
- Reportes de `reportes/` (Semgrep, ESLint, npm audit), si existen.

## Salidas
- Tabla: ID (ERR-xx), severidad, OWASP:2025 y CWE, archivo:línea, evidencia con fragmento, fuente, confianza, acción.
- Falsos positivos descartados, limitaciones y versiones usadas.

## Criterios de aceptación
1. Recorre todos los ERR del catálogo y solo cita IDs existentes.
2. Aplica la "Condición de aplicación": no reporta un patrón neutralizado por un control en el código ni una entrada hipotética sin evidencia.
3. Cada hallazgo se apoya en una línea real y un fragmento verificados antes de citarlos.
4. La severidad es la del catálogo con sus reglas de ajuste; la confianza sigue la "Escala de confianza" y no cambia la severidad.
5. Una verificación no concluyente se reporta con confianza Baja y la nota "no verificado".
6. Los secretos se muestran solo con sus primeros 4 caracteres.
7. Cada alerta de un reporte de herramientas se confirma o se descarta con motivo.
8. Sobre un caso con errores sembrados, detecta al menos el 90 % de los listados en su `ESPERADO`, con la línea correcta y sin marcar como error lo que el `ESPERADO` lista como falso positivo.
9. Sobre un caso limpio de control, 0 hallazgos de confianza Media o Alta; se permiten observaciones de confianza Baja.
10. No reporta mantenibilidad ni estilo.

## Casos límite
- Sin reportes de herramientas: lo declara y baja la confianza de lo inferido.
- Patrón fuera de catálogo: ERR-99, confianza máxima Media.
- Hallazgo sin vía de explotación visible: confianza Baja.

## Fuera de alcance
Ejecutar el código auditado, aplicar correcciones o evaluar mantenibilidad.