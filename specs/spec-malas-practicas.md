# Especificación: agente de malas prácticas (`codeguard-malas-practicas`)

Versión 2.1 · JavaScript/Node.js backend · Basada en `knowledge/clean-code.md`

## Propósito
Detectar problemas de mantenibilidad y diseño con mediciones y umbrales trazables.

## Entradas
- Alcance recibido del orquestador y contexto Node.
- `knowledge/clean-code.md` y `knowledge/estandares-empresa.md`.
- Reportes de ESLint o Semgrep en `reportes/`, si existen.

## Salidas
- Tabla: ID (CC-xx o EST-xx), severidad, archivo:línea, medición o evidencia, fuente, confianza, acción.
- Limitaciones y versiones usadas.

## Criterios de aceptación
1. Recorre todos los CC aplicables, mide cada umbral y cita la función y la medición.
2. Aplica la "Condición de aplicación": respeta las convenciones declaradas por el proyecto y no reporta código generado ni de terceros.
3. Ninguna mala práctica supera severidad Media; lo que no encaja va como CC-99, severidad Baja.
4. Si un EST sobrescribe un umbral, usa el del EST e indica que lo hace.
5. No duplica lo que ya es error ni vulnerabilidad.
6. Sobre un caso con prácticas sembradas, detecta al menos el 70 % de las listadas como esperadas en su `ESPERADO`.
7. Sobre un caso limpio de control, 0 hallazgos de severidad Media con confianza Media o Alta; se permiten observaciones de severidad Baja.

## Casos límite
- Sin reportes: usa lectura del código y lo declara.
- Umbral por defecto sin editar: lo indica.

## Fuera de alcance
Detectar vulnerabilidades (corresponde a errores), ejecutar o modificar el código.