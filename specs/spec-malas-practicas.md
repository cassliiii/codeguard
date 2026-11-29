# Especificación: agente de malas prácticas (`codeguard-malas-practicas`)

Versión 2.0 · JavaScript/Node.js backend · Basada en `knowledge/clean-code.md` v2.0

## Propósito
Detectar problemas de mantenibilidad y diseño con mediciones y umbrales trazables.

## Entradas
- Alcance y contexto Node.
- `knowledge/clean-code.md` y `knowledge/estandares-empresa.md`.
- Reportes de ESLint o Semgrep en `reportes/`, si existen.

## Salidas
- Tabla: ID (CC-xx o EST-xx), severidad, archivo:línea, medición o evidencia, fuente, acción.
- Limitaciones y versiones usadas.

## Criterios de aceptación
1. Recorre todos los CC aplicables y mide cada umbral con la función citada.
2. Sobre `pagos.js`: reporta al menos 5 de CC-11, CC-05, CC-12, CC-19, CC-21 y CC-08, sin repetir lo que ya es error (la línea 24 es ERR-22).
3. Sobre `utils.js`: de 0 a 2 hallazgos, de severidad Baja.
4. Ninguna mala práctica supera severidad Media.
5. Si un EST sobrescribe un umbral, usa el del EST e indica que lo hace.
6. Lo que no encaja va como CC-99, severidad Baja.

## Casos límite
- Sin reportes: usa lectura del código y lo declara.
- Umbral por defecto sin editar: lo indica.

## Fuera de alcance
Detectar vulnerabilidades (corresponde a errores), ejecutar o modificar el código.