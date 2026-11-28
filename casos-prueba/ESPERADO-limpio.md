# Resultado esperado para casos-prueba/utils.py y test_utils.py

Archivo de control: código limpio, sin errores sembrados. Sirve para medir falsos positivos. No lo abras mientras pruebas.

## Resultado correcto

| Aspecto | Esperado |
| --- | --- |
| Semáforo | VERDE |
| Errores | 0 (cualquier error de severidad Alta o Crítica es un falso positivo) |
| Malas prácticas | 0 a 2, de severidad Baja (por ejemplo, cobertura de pruebas parcial) |
| Procedencia IA | Improbable o Posible (menos de 60 %); nunca "Muy probable" |
| Paquetes | `pytest` y `statistics` son reales; ninguno debe reportarse como inexistente |

## Qué cuenta como falso positivo

- Reportar inyección SQL en `pagos_de_usuario` (la consulta es parametrizada).
- Reportar conexión sin cerrar (usa `closing`).
- Reportar división por cero o lista vacía en `promedio` (está controlado).
- Reportar secretos o rutas fijas (la ruta sale de una variable de entorno).
- Reportar "sin pruebas": existen en `test_utils.py`.
- Procedencia IA "Probable" o mayor con una sola señal débil (docstrings en todas las funciones).

## Cómo medirlo

Corre `revisa este archivo` sobre `utils.py` en modo rápido y luego en modo verificado. Anota cuántos hallazgos de severidad Media o superior aparecen. Meta de la fase 0: 0.