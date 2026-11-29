# Especificación: agente de errores (`codeguard-errores`)

Versión 2.0 · JavaScript/Node.js backend · Basada en `knowledge/owasp-top10.md` v2.0

## Propósito
Detectar bugs, fallos de lógica y vulnerabilidades, interpretando reportes de herramientas y sumando análisis propio.

## Entradas
- Alcance (archivo, carpeta, commit o PR) y contexto Node (`package.json`, lockfile, framework).
- `knowledge/owasp-top10.md` y `knowledge/estandares-empresa.md`.
- Reportes en `reportes/` (Semgrep, ESLint, npm audit), si existen.

## Salidas
- Tabla: ID (ERR-xx), severidad, OWASP:2025 y CWE, archivo:línea, evidencia con fragmento, fuente, confianza, acción.
- Falsos positivos descartados, limitaciones y versiones usadas.

## Criterios de aceptación
1. Sobre `pagos.js`: detecta los 12 errores sembrados de `ESPERADO.md` (ERR-01, 13, 22, 23, 03, 14, 24, 32, 34, 16, 20 y 29), con la línea correcta.
2. Sobre `utils.js`: 0 hallazgos de severidad Media o superior.
3. Cada hallazgo se apoya en una línea real verificada antes de citarla.
4. La severidad sigue los criterios y ajustes del archivo de conocimiento.
5. Los secretos se muestran solo con sus primeros 4 caracteres.
6. Una verificación no concluyente se reporta con confianza Baja y la nota "no verificado".
7. No reporta como inyección la consulta parametrizada de la línea 37 de `pagos.js`.
8. No reporta mantenibilidad ni estilo.

## Casos límite
- Sin reportes de herramientas: lo declara y baja la confianza de lo inferido.
- Patrón fuera de catálogo: ERR-99, confianza máxima Media.
- Hallazgo sin vía de explotación visible: confianza Baja.

## Fuera de alcance
Ejecutar el código auditado, aplicar correcciones o evaluar mantenibilidad.