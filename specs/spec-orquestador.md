# Especificación: orquestador (`codeguard`)

Versión 2.1 · JavaScript/Node.js backend · Basada en los archivos de `knowledge/` (la versión usada consta en cada informe)

## Propósito
Coordinar la auditoría de un alcance (archivo, carpeta, commit o PR) de cualquier proyecto Node con tres agentes y emitir un informe único, trazable y guardado en `informes/`.

## Entradas
- Alcance y modo (rápido por defecto, verificado a petición).
- Contexto del proyecto: `package.json`, lockfile, configuración de ESLint/Prettier.
- Reportes de `reportes/` (Semgrep, ESLint, npm audit), si existen.
- `knowledge/` como única fuente de reglas.

## Salidas
`informes/informe-<archivo>-<AAAA-MM-DD>.md` con: cabecera (alcance revisado y excluido, fecha, modo, versión de cada archivo de conocimiento, contexto Node), resumen (semáforo, conteos, procedencia, alertas de herramientas), tres secciones, "No confirmados" (modo verificado) y limitaciones.

## Criterios de aceptación
1. El informe se guarda en `informes/` con el nombre indicado y es lo único que el orquestador escribe.
2. Aplica las exclusiones por defecto y declara qué se revisó y qué se excluyó. Con alcance grande, prioriza y lista lo no revisado.
3. Indica "fuera de alcance" para lenguajes no cubiertos, sin inventar hallazgos.
4. Todo ID citado existe en `knowledge/` (incluidos ERR-99 y CC-99) y la columna ID usa el ID del catálogo.
5. Los conteos del resumen coinciden con las filas de las tablas.
6. Semáforo: ROJO con error Crítico o Alto de confianza Media o Alta; ÁMBAR con errores Medios de confianza Media o Alta o con 3 o más malas prácticas Medias; VERDE en otro caso. Los hallazgos de confianza Baja se marcan "observación" y no cambian el semáforo.
7. Un mismo defecto no aparece a la vez en Errores y en Malas prácticas; Procedencia lista sus señales con referencia cruzada.
8. Con reportes de herramientas presentes, informa cuántas alertas se recibieron, confirmaron y descartaron.
9. Modo verificado: tres pasadas; el acuerdo no sube la confianza propia del hallazgo, 2/3 la baja un nivel y 1/3 va a "No confirmados"; muestra conteos y fórmula.
10. Secciones sin elementos dicen "Sin hallazgos".

## Validación
Se comprueba con los casos de `casos-prueba/` (un caso con errores sembrados y uno limpio, cada uno con su `ESPERADO`). Cada equipo puede añadir casos propios con el mismo formato.

## Casos límite
- Sin MCP de GitHub: declara el historial como no verificable.
- Sin reportes de herramientas: lo declara y baja la confianza de lo inferido.
- Subagente que falla: lo informa en limitaciones y no inventa su sección.

## Fuera de alcance
Modificar el código auditado, aplicar correcciones, probar autoría o decidir sanciones.