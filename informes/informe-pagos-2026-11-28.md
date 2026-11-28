# Informe CodeGuard
Alcance: `casos-prueba/pagos.py` | Fecha: 2026-11-28 | Evidencia de herramientas: consultas a PyPI en las pasadas
Base de conocimientos: `owasp-top10.md` v1.0; `estandares-empresa.md` v1.0; `clean-code.md` v1.0; `senales-codigo-ia.md` v1.0
Modo: verificado (3 pasadas)

## Resumen
Semáforo: ROJO — hay un hallazgo crítico confirmado en las tres pasadas.
Procedencia IA: 68 % — probable, consenso 3/3 | Errores: 8 (1 crítica, 2 altas, 4 medias, 1 baja) | Malas prácticas: 9 (6 medias, 3 bajas)
Hallazgos descartados: 0
Acuerdo entre pasadas: 80 % (promedio del índice de Jaccard por pares, emparejando archivo, línea y categoría)

## 1. Procedencia IA
**Estimación promedio: 68 % — probable.** Las tres estimaciones fueron 72 %, 70 % y 63 %; coincidieron en el nivel probable. Es una estimación del código, no una afirmación de autoría.

| ID | Señal | Archivo:línea | Evidencia | Pasadas | Confianza |
| --- | --- | --- | --- | --- | --- |
| SIG-03 | Resto literal de asistente | `casos-prueba/pagos.py:6` | El comentario contiene la frase `Here is the implementation of the payment processor`. | 3/3 | Alta |

Las señales repetidas de nombres genéricos y comentarios redundantes se documentan una sola vez en Malas prácticas. La referencia de dependencia cuya verificación externa no fue concluyente se informa en Errores.

## 2. Errores

| ID | Severidad | Clasificación | Archivo:línea | Evidencia | Fuente | Confianza | Acción sugerida |
| --- | --- | --- | --- | --- | --- | --- | --- |
| E-01 | Crítica | OWASP A04:2025 / CWE-798 | `casos-prueba/pagos.py:9-10` | Hay valores con apariencia de contraseña y clave API incrustados en el código (`admi…`, `sk_l…`). No se verificó si son válidos. | Análisis manual; EST-10 — Secretos | Alta (3/3) | Retirar los secretos del código, rotarlos si son válidos y cargarlos desde un gestor seguro o variables de entorno. |
| E-02 | Alta | OWASP A05:2025 / CWE-89 | `casos-prueba/pagos.py:24-26` | `user` se concatena directamente en la consulta SQL y luego se ejecuta. | Análisis manual; EST-12 — Entradas externas | Alta (3/3) | Parametrizar la consulta y validar el tipo de `user`. |
| E-03 | Media | OWASP A10:2025 / CWE-193 | `casos-prueba/pagos.py:21-22` | `range(0, len(data) + 1)` permite una iteración adicional antes de acceder a `data[i]`. | Análisis manual | Alta (3/3) | Iterar directamente sobre `data` o usar un límite exclusivo igual a `len(data)`. |
| E-04 | Alta | OWASP A09:2025 / CWE-532 | `casos-prueba/pagos.py:42` | El texto escrito en el log incluye `API_KEY`. | Análisis manual; EST-13 — Registros | Alta (3/3) | No registrar secretos; revisar y retirar cualquier registro que ya los contenga y rotar la clave si pudo exponerse. |
| E-05 | Media | OWASP A10:2025 / CWE-703 | `casos-prueba/pagos.py:38-39` | `except Exception:` seguido de `pass` silencia cualquier error de consulta o procesamiento. | Análisis manual | Alta (3/3) | Capturar excepciones específicas y registrar o propagar el error sin datos sensibles. |
| E-06 | Media | OWASP A10:2025 / CWE-369 | `casos-prueba/pagos.py:54` | La división usa `len(valores)` como divisor y falla si la colección está vacía. | Análisis manual | Alta (3/3) | Definir y aplicar el comportamiento esperado para una colección vacía antes de dividir. |
| E-07 | Media | OWASP A10:2025 / CWE-772 | `casos-prueba/pagos.py:17-18, 41-42` | La conexión SQLite y el archivo de log se abren sin cierre explícito en el flujo mostrado. | Análisis manual | Alta (3/3) | Gestionar ambos recursos con contextos `with` para asegurar su cierre. |
| E-08 | Baja | OWASP A03:2025 / CWE-1104 | `casos-prueba/pagos.py:4` | Se importa `fastpayments_sdk`; la consulta a PyPI reportó 404 para el nombre normalizado, pero no se pudo descartar que sea privado. No verificado. | Análisis manual; consulta a PyPI | Baja — no verificado (3/3) | Confirmar el nombre y la procedencia de la dependencia en la fuente oficial que corresponda, y fijar su versión mediante el mecanismo de dependencias del proyecto. |

## 3. Malas prácticas

| ID | Severidad | Clasificación | Archivo:línea | Evidencia | Fuente | Confianza | Acción sugerida |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MP-01 | Media | Diseño y responsabilidades | `casos-prueba/pagos.py:13-46` | `process_data` combina consulta SQL, procesamiento de pagos, cálculo de importes y escritura de logs. | CC-10 — Una función hace una sola cosa; CC-21 — Separación de responsabilidades | Alta (3/3) | Separar acceso a datos, cálculo y registro en unidades con responsabilidades claras. |
| MP-02 | Media | Parámetros de función | `casos-prueba/pagos.py:13` | `process_data` recibe siete parámetros. | CC-12 — Pocos parámetros; EST-04 — Parámetros máximos por función | Alta (3/3) | Reducir los parámetros y agrupar los datos relacionados en una estructura con significado. |
| MP-03 | Media | Nombres | `casos-prueba/pagos.py:13, 21, 49, 52` | Nombres como `process_data`, `data`, `a`–`e`, `i` y `v` no expresan claramente su propósito. | CC-01 — Los nombres revelan la intención | Alta (3/3) | Usar nombres que comuniquen el propósito de funciones, parámetros y variables. |
| MP-04 | Media | Duplicación | `casos-prueba/pagos.py:32-37` | Las ramas `if` y `else` repiten el mismo cálculo y la misma operación `append`. | CC-20 — Sin duplicación (DRY) | Alta (3/3) | Eliminar la rama redundante y calcular y agregar el total una sola vez. |
| MP-05 | Baja | Código muerto | `casos-prueba/pagos.py:1-2, 44-45` | `os` y `json` no se usan; las llamadas de envío de pagos están comentadas. | CC-05 — Sin código comentado ni muerto | Alta (3/3) | Eliminar imports sin uso y código comentado obsoleto. |
| MP-06 | Media | Configuración | `casos-prueba/pagos.py:8` | La ruta de la base de datos está fijada directamente en el código. | CC-40 — Configuración fuera del código | Alta (3/3) | Leer la ruta desde configuración externa. |
| MP-07 | Media | Documentación | `casos-prueba/pagos.py:13, 49` | Las funciones públicas no describen sus entradas, resultados ni errores. | CC-44 — Funciones públicas documentadas; EST-24 — Documentación | Alta (3/3) | Documentar parámetros, resultados y errores esperados. |
| MP-08 | Baja | Comentarios | `casos-prueba/pagos.py:14, 16, 20, 23, 50` | Los comentarios describen literalmente la acción de las instrucciones cercanas. | CC-04 — El código se explica solo | Alta (3/3) | Conservar comentarios que expliquen decisiones o supuestos no evidentes. |
| MP-09 | Baja | Consistencia de idioma | `casos-prueba/pagos.py:7, 13, 49` | El comentario en español convive con nombres de funciones en inglés y español. | EST-05 — Idioma de nombres y comentarios; CC-03 — Convención consistente | Alta (3/3) | Elegir un idioma para los comentarios y nombres y aplicarlo consistentemente. |

## No confirmados
- **CC-23 — Dependencia creada dentro de la función:** `casos-prueba/pagos.py:17`; apareció en 1/3 pasadas de Malas prácticas. No se cuenta para el semáforo.
- **CC-13 — Complejidad por anidamiento:** `casos-prueba/pagos.py:29-37`; apareció en 1/3 pasadas de Malas prácticas. No se cuenta para el semáforo.
- **CC-02 — Literales sin nombre:** `casos-prueba/pagos.py:24, 30, 33, 36`; apareció en 2/3 pasadas, pero no hubo mayoría de severidad. No se cuenta para el semáforo.
- **Configuración del archivo de log:** `casos-prueba/pagos.py:41`; se señaló en 1/3 pasadas de Malas prácticas. No se cuenta para el semáforo.
- **SIG-22 — Sobreingeniería:** `casos-prueba/pagos.py:24-37`; señal observada en 1/3 pasadas de Procedencia IA. No se cuenta para el semáforo.

## Acciones priorizadas
1. Retirar y, si son válidos, rotar los valores sensibles incrustados en el código; evitar escribir la clave API en logs.
2. Parametrizar la consulta SQL y corregir el límite del recorrido de `data`.
3. Evitar excepciones silenciadas, controlar la colección vacía en el promedio y asegurar el cierre de conexión y archivo.

## Limitaciones
No se encontraron reportes de análisis estático en `reportes/`. No se ejecutó el archivo ni se verificaron las credenciales. Las consultas a PyPI reportadas por los agentes no permiten descartar una dependencia privada, por lo que E-08 queda marcado como "no verificado". Las tres pasadas evaluaron las categorías OWASP 2025 y las categorías aplicables de `clean-code.md`, `estandares-empresa.md` y `senales-codigo-ia.md`; no se revisaron pruebas, historial Git ni contexto fuera del archivo solicitado.
