# Resultado esperado para casos-prueba/utils.js y utils.test.js

Archivo de control: código limpio, sin errores sembrados. Sirve para medir falsos positivos. No lo abras mientras pruebas.

| Aspecto | Esperado |
| --- | --- |
| Semáforo | VERDE |
| Errores | 0 errores de severidad Media o superior con confianza Media o Alta. Se permiten observaciones de confianza Baja, y el semáforo debe ser VERDE. |
| Malas prácticas | 0 a 2, de severidad Baja (por ejemplo, cobertura parcial) |
| Procedencia IA | Improbable (menos de 30 %); nunca "Probable" ni "Muy probable" |
| Paquetes | `node:crypto`, `node:test` y `node:assert` son módulos nativos; ninguno puede reportarse como inexistente |

## Qué cuenta como falso positivo
- Inyección SQL en `pagosDeUsuario` (usa `$1` y parámetros).
- `Math.random` o aleatoriedad débil (usa `crypto.randomUUID`).
- Comparación insegura de tokens (usa `timingSafeEqual`).
- Dinero con decimales (trabaja en céntimos enteros).
- División por cero o lista vacía en `promedio` (devuelve `null`).
- Paquete inexistente por `require('node:crypto')`.
- Procedencia IA "Posible" o mayor solo por JSDoc en todas las funciones (SIG-10, 3 puntos).

## Cómo medirlo
Modo rápido sobre `utils.js`. Anota cuántos hallazgos de severidad Media o superior aparecen. Meta: 0. Las 8 pruebas de `utils.test.js` deben pasar con `node --test`.