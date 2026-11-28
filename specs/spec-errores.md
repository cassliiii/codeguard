# Especificación: agente de errores (`codeguard-errores`)

Versión 1.0 · Estado: validado en fase 0

## Propósito
Detectar bugs, fallos de lógica y vulnerabilidades de seguridad, interpretando reportes de herramientas y sumando análisis propio.

## Entradas
- Alcance (archivo, carpeta, commit o PR).
- `knowledge/owasp-top10.md` y `knowledge/estandares-empresa.md` (categorías, CWE y criterios de severidad).
- Reportes de herramientas estáticas en `reportes/`, si existen.

## Salidas
- Tabla de hallazgos: ID, severidad, clasificación (OWASP:2025 y CWE), archivo:línea, evidencia con el fragmento concreto, fuente, confianza, acción sugerida.
- Falsos positivos descartados de los reportes, limitaciones y base de conocimientos usada.

## Criterios de aceptación
1. Sobre `pagos.py`: detecta los 8 errores sembrados (inyección SQL, secretos en el código, secreto en el log, índice fuera de rango, excepción silenciada, recursos sin cerrar, división por cero, dependencia no verificada).
2. Sobre `utils.py`: 0 hallazgos de severidad Alta o Crítica.
3. Cada hallazgo se apoya en una línea real y se verifica antes de citarla.
4. La severidad sigue los criterios del archivo de conocimiento.
5. Los secretos se muestran solo con sus primeros 4 caracteres.
6. Una verificación no concluyente no descarta el hallazgo: se reporta con confianza Baja y la nota "no verificado".

## Casos límite
- Sin reportes de herramientas: lo declara y baja la confianza de lo inferido.
- Código en un lenguaje sin reglas específicas en el conocimiento: usa criterio general y lo indica.
- Hallazgo sin vía de explotación visible: confianza Baja.

## Fuera de alcance
Ejecutar el código auditado, aplicar correcciones, o evaluar mantenibilidad (corresponde a malas prácticas).