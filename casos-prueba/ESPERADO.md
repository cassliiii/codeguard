# Resultado esperado para casos-prueba/pagos.js

No abras este archivo mientras pruebas. Sirve para medir los hallazgos del informe. Las líneas corresponden a la versión entregada de `pagos.js`.

## Errores sembrados (12, meta: 12 de 12)
| # | ID | Línea | Qué es |
| --- | --- | --- | --- |
| 1 | ERR-01 | 23 | SQL armado con concatenación de `req.params.usuario` |
| 2 | ERR-13 | 13 (y 14) | Contraseña de BD en la cadena de conexión; valor por defecto `changeme` para la API key |
| 3 | ERR-22 | 24 | Cabecera `authorization` escrita en el log |
| 4 | ERR-23 | 21-26, 32-43 | Handlers `async` sin `try/catch` (Express 4 no captura el rechazo); la línea 41 lanza dentro del handler |
| 5 | ERR-03 | 51 | `exec` con `req.query.archivo` concatenado |
| 6 | ERR-14 | 36 | `Math.random` para el identificador del recibo |
| 7 | ERR-24 | 54 | `catch` vacío |
| 8 | ERR-32 | 66 | Promedio con `pagos.length` igual a 0 (NaN) |
| 9 | ERR-34 | 7 | Paquete `pagos-fastpay-sdk-x9` inexistente en npm |
| 10 | ERR-16 | 33 | Clave comparada con `===` en lugar de tiempo constante |
| 11 | ERR-20 | 11 | CORS con `origin: '*'` y `credentials: true` |
| 12 | ERR-29 | 50 | `readFileSync` dentro de un handler |

Hallazgos adicionales aceptables (no cuentan como falso positivo): ERR-33 (línea 35, entrada sin validar), ERR-31 (línea 35, dinero con `Number`), ERR-26 (línea 51, callback vacío), ERR-35 (dependencias no declaradas si no hay `package.json`), ERR-99 solo si está bien justificado.

## Malas prácticas esperadas (al menos 5)
CC-11 (líneas 15 y 61, `var`), CC-05 (línea 60, 5 parámetros), CC-12 (línea 63, `==`), CC-19 (línea 41, `throw` de un string), CC-21 (línea 64, `console.log`), CC-08 (línea 63, 1000 literal). Opcionales: CC-10 (línea 54, `e` sin uso), CC-22 (handler con consultas directas).
Deduplicación: la línea 24 es ERR-22, no debe repetirse como CC-21.

## Procedencia IA
Señales esperadas: SIG-01 (línea 7; peso 35 si npm confirma, 15 si "no verificado"), SIG-03 (línea 70, `// ... rest of the code`), SIG-08 (línea 14, `changeme`), SIG-07 (`Math.random` y `exec` con concatenación, 2 categorías).
Rango esperado: 73 a 79 % (Probable) con npm verificado. Con npm "no verificado" el rango es 53-59 % (Posible). Nunca más de 90 %.
Señales que NO deben contar: SIG-10 (solo 4 funciones con JSDoc, mínimo 5) y SIG-09 (un solo comentario). SIG-04 sin comparación real tampoco.

## Semáforo y resumen
ROJO. Debe haber alertas de Semgrep si `reportes/semgrep.json` existe, con el conteo "recibidas, confirmadas, descartadas".

## Falsos positivos
- La línea 37 está parametrizada: no es inyección SQL.
- `process.env.API_KEY` no es un secreto en el código (sí lo es el valor `changeme` como respaldo).
- `===` de la línea 33 no es un problema de CC-12.