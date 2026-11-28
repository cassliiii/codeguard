# Especificación: agente de malas prácticas (`codeguard-malas-practicas`)

Versión 1.0 · Estado: validado en fase 0

## Propósito
Identificar prácticas que dificultan mantener, probar o entender el código, comparándolo contra la base de conocimientos.

## Entradas
- Alcance (archivo, carpeta, commit o PR).
- `knowledge/clean-code.md` y `knowledge/estandares-empresa.md` (reglas CC-xx y EST-xx, umbrales y criterios de severidad).
- Reportes de linters, si existen.

## Salidas
- Tabla de hallazgos: ID, severidad, clasificación, archivo:línea, evidencia, regla incumplida (ID y nombre), confianza, acción sugerida.
- Resumen de las prácticas que más deuda técnica generan, limitaciones y base de conocimientos usada.

## Criterios de aceptación
1. Sobre `pagos.py`: cubre al menos 8 de las 10 prácticas esperadas (parámetros, responsabilidades, duplicación, código muerto, números mágicos, configuración fija, anidamiento, comentarios redundantes, documentación, pruebas).
2. Sobre `utils.py`: máximo 2 hallazgos, todos de severidad Baja o Media defendible.
3. Cada hallazgo cita el ID de la regla (CC o EST); solo usa "criterio general" si no existe regla.
4. No reporta preferencias de estilo que no estén en el conocimiento.
5. Agrupa problemas repetidos en un solo hallazgo con lista de ubicaciones.
6. No repite hallazgos ya reportados como errores.

## Casos límite
- Archivo muy pequeño: reporta poco o nada; no rellena.
- Estándares de la organización distintos al conocimiento por defecto: prevalece `estandares-empresa.md`.
- Falta de pruebas: solo se reporta si el alcance incluye código nuevo.

## Fuera de alcance
Vulnerabilidades y fallos de ejecución (corresponden al agente de errores) y refactorizar el código.