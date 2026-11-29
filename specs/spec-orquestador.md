# Especificación: orquestador (`codeguard`)

Versión 2.0 · JavaScript/Node.js backend · Basada en `knowledge/` v2.0

## Propósito
Coordinar la auditoría de un alcance (archivo, carpeta, commit o PR) con tres agentes y emitir un informe único, trazable y guardado en `informes/`.

## Entradas
- Alcance y modo (rápido por defecto, verificado a petición).
- `package.json`, lockfile, configuración de ESLint/Prettier si existen.
- `reportes/semgrep.json` y demás reportes de `reportes/`, si existen.
- Archivos de `knowledge/` (únicas reglas).

## Salidas
`informes/informe-<archivo>-<AAAA-MM-DD>.md` con: cabecera (alcance, fecha, modo, versión de cada archivo de conocimiento), resumen (semáforo, conteos, procedencia, alertas de Semgrep), tres secciones, "No confirmados" (modo verificado) y limitaciones.

## Criterios de aceptación
1. El informe se guarda en `informes/` con el nombre indicado y es lo único que el orquestador escribe.
2. Todo ID citado existe en `knowledge/` (incluidos ERR-99 y CC-99).
3. Los conteos del resumen coinciden con las filas de las tablas.
4. Semáforo: ROJO con error Crítico o Alto de confianza Media o Alta; ÁMBAR con errores Medios o 3 o más malas prácticas Medias; VERDE en otro caso.
5. Un mismo defecto no aparece a la vez en Errores y Malas prácticas; Procedencia lista sus señales con referencia cruzada.
6. Con `reportes/semgrep.json` presente, informa "Alertas de Semgrep: N recibidas, M confirmadas, K descartadas".
7. Modo verificado: tres pasadas, 3/3 Alta, 2/3 Media, 1/3 en "No confirmados", con conteos y fórmula visibles.
8. Sobre `pagos.js`: semáforo ROJO. Sobre `utils.js`: semáforo VERDE.
9. Secciones sin elementos dicen "Sin hallazgos".

## Casos límite
- Sin MCP de GitHub: declara el historial como no verificable.
- Sin reportes de herramientas: lo declara y baja la confianza de lo inferido.
- Subagente que falla: lo informa en limitaciones y no inventa su sección.

## Fuera de alcance
Modificar el código auditado, aplicar correcciones, probar autoría o decidir sanciones.