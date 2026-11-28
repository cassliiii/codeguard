# Informe CodeGuard
Alcance: `casos-prueba/pagos.py` | Fecha: 2026-11-28 | Evidencia de herramientas: Semgrep (`reportes/semgrep.json`), PyPI
Base de conocimientos: `knowledge/owasp-top10.md` v1.0; `knowledge/estandares-empresa.md` v1.0; `knowledge/clean-code.md` v1.0; `knowledge/senales-codigo-ia.md` v1.0
Modo: rápido

## Resumen
Semáforo: ROJO — hay errores de severidad alta con confianza media o alta.
Procedencia IA: 73 % — probable, confianza media | Errores: 8 (2 altas, 5 medias, 1 baja) | Malas prácticas: 10 (5 medias, 5 bajas)
Hallazgos descartados: 0
Acuerdo entre pasadas: no aplica

## 1. Procedencia IA
**Puntaje estimado: 73 % — probable, confianza media.** Se reconstruye como 25 + 25 + 10 + 10 + 3 = 73 puntos.

| ID | Señal | Archivo:línea | Evidencia | Peso | Referencia cruzada |
| --- | --- | --- | --- | --- | --- |
| SIG-01 | Dependencia no encontrada en el registro público | `casos-prueba/pagos.py:4` | La consulta de PyPI para `fastpayments-sdk` devolvió 404; no se descarta que sea una dependencia privada. | Alto — 25 | Ver E-08 |
| SIG-03 | Restos literales de asistente | `casos-prueba/pagos.py:6, 39` | Comentario `Here is the implementation of the payment processor` y `pass` sin implementación en el manejador de excepciones. | Alto — 25 | Ver E-05 |
| SIG-10 | Diferencia de estilo respecto al repositorio | `casos-prueba/pagos.py:13-54` | Nombres genéricos y comentarios línea a línea contrastan con el estilo de otros módulos. | Medio — 10 | Ver MP-02, MP-03 y MP-08 |
| SIG-11 | Comentarios que repiten el código | `casos-prueba/pagos.py:14, 16, 20, 23, 50` | Comentarios como “Inicializa el resultado” y “Calcula el promedio” describen acciones visibles en el código. | Medio — 10 | Ver MP-08 |
| SIG-21 | Nombres genéricos | `casos-prueba/pagos.py:13, 15` | `process_data`, `data` y `result` son nombres poco específicos. | Bajo — 3 | Ver MP-02, MP-03 |

Señales buscadas y no encontradas: SIG-02, SIG-04, SIG-12, SIG-13, SIG-20, SIG-22, SIG-23, DEC-01 y DEC-02. El puntaje es una estimación, no una afirmación de autoría.

## 2. Errores

| ID | Severidad | Clasificación | Archivo:línea | Evidencia | Fuente | Confianza | Acción sugerida |
| --- | --- | --- | --- | --- | --- | --- | --- |
| E-01 | Alta | OWASP A10:2025 / CWE-193 | `casos-prueba/pagos.py:21-22` | `range(0, len(data) + 1)` seguido de `user = data[i]`; con una lista no vacía, la iteración adicional produce `IndexError` fuera del `try`. | Análisis manual | Alta | Iterar directamente sobre `data` o usar un rango cuyo límite sea `len(data)`. |
| E-02 | Alta | OWASP A05:2025 / CWE-89 | `casos-prueba/pagos.py:24, 26` | `user` se concatena en la consulta SQL y luego se pasa a `cursor.execute(query)`. Semgrep identifica la ejecución de SQL crudo; la concatenación se encuentra en la línea 24. | Semgrep `python.sqlalchemy.security.sqlalchemy-execute-raw-query.sqlalchemy-execute-raw-query`; análisis manual | Media | Usar una consulta parametrizada y comprobar que el valor se pasa como parámetro, no como parte de la cadena SQL. |
| E-03 | Media | OWASP A07:2025 / CWE-798 | `casos-prueba/pagos.py:9-10` | Se asignan directamente al código valores con apariencia de contraseña y clave API (`admi…`, `sk_l…`). No se verificó su validez. | Análisis manual; EST-10 — Secretos | Media | Eliminar los valores del código, cargarlos desde un gestor de secretos o variables de entorno y rotarlos si son válidos. |
| E-04 | Media | OWASP A09:2025 / CWE-532 | `casos-prueba/pagos.py:42` | Cuando el flujo alcanza la escritura de `log.txt`, el texto incluye `API_KEY`. | Análisis manual; EST-13 — Registros (logs) | Alta | No incluir secretos en logs; retirar registros expuestos y rotar la clave si pudo haberse divulgado. |
| E-05 | Media | OWASP A10:2025 / CWE-703 | `casos-prueba/pagos.py:38-39` | `except Exception:` seguido de `pass` silencia errores de consulta y procesamiento. | Análisis manual | Alta | Capturar excepciones específicas y registrar o propagar el fallo sin datos sensibles. |
| E-06 | Media | OWASP A10:2025 / CWE-369 | `casos-prueba/pagos.py:54` | `return suma / len(valores)` divide por cero si `valores` está vacío. | Análisis manual | Alta | Definir el comportamiento para una lista vacía y comprobarla antes de dividir. |
| E-07 | Media | OWASP A10:2025 / CWE-772 | `casos-prueba/pagos.py:17, 41` | La conexión SQLite y el archivo se abren sin un cierre explícito antes del final de la función. | Análisis manual | Media | Gestionar la conexión y el archivo con contextos que aseguren su cierre en todos los caminos. |
| E-08 | Baja | OWASP A03:2025 / CWE-1104 | `casos-prueba/pagos.py:4` | Se importa `fastpayments_sdk`; la consulta a PyPI para `fastpayments-sdk` devolvió 404, pero no se pudo descartar un paquete privado. No verificado. | Análisis manual; consulta a PyPI | Baja — no verificado | Confirmar la fuente y el nombre de la dependencia con el proveedor correspondiente y fijar una versión en el mecanismo de dependencias del proyecto. |

## 3. Malas prácticas

| ID | Severidad | Clasificación | Archivo:línea | Evidencia | Fuente | Confianza | Acción sugerida |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MP-01 | Media | Diseño | `casos-prueba/pagos.py:13-46` | `process_data` combina consultas SQL, cálculo de pagos, acumulación de resultados y escritura de logs. | CC-10 — Una función hace una sola cosa; CC-21 — Separación de responsabilidades | Alta | Separar acceso a datos, cálculo y registro en funciones con responsabilidades acotadas. |
| MP-02 | Media | Diseño | `casos-prueba/pagos.py:13` | `process_data` recibe siete parámetros, por encima del máximo de cuatro. | CC-12 — Pocos parámetros; EST-04 — Parámetros máximos por función | Alta | Reducir el número de parámetros o agrupar los datos relacionados en una estructura con significado. |
| MP-03 | Media | Legibilidad | `casos-prueba/pagos.py:13` | Nombres como `process_data` y parámetros `a`, `b`, `c`, `d`, `e` no expresan su propósito. | CC-01 — Los nombres revelan la intención | Alta | Usar nombres descriptivos para la función y sus parámetros. |
| MP-04 | Media | Mantenibilidad | `casos-prueba/pagos.py:32-37` | Las ramas `if` y `else` repiten el mismo cálculo y la misma operación de agregado. | CC-20 — Sin duplicación (DRY) | Alta | Eliminar la condición redundante y realizar el cálculo una sola vez. |
| MP-05 | Baja | Legibilidad | `casos-prueba/pagos.py:30, 33, 36` | El umbral `1000` y la tasa `0.18` aparecen como literales sin nombres explicativos. | CC-02 — Sin números ni textos mágicos | Alta | Extraerlos a constantes descriptivas. |
| MP-06 | Baja | Código muerto | `casos-prueba/pagos.py:1-2, 4, 44-45` | Imports sin uso visible y llamadas del cliente conservadas como código comentado. | CC-05 — Sin código comentado ni muerto | Alta | Eliminar imports innecesarios y código comentado obsoleto. |
| MP-07 | Baja | Documentación | `casos-prueba/pagos.py:13, 49` | Las funciones no tienen docstrings que describan entradas, salidas y errores. | CC-44 — Funciones públicas documentadas; EST-24 — Documentación | Alta | Documentar parámetros, resultados y errores esperados. |
| MP-08 | Baja | Consistencia de idioma y comentarios | `casos-prueba/pagos.py:6-7, 14, 16, 20, 23, 50` | Se mezclan comentarios en inglés y español, y varios comentarios repiten la acción del código. | EST-05 — Idioma de nombres y comentarios; CC-04 — El código se explica solo | Alta | Mantener un idioma coherente y eliminar comentarios redundantes. |
| MP-09 | Baja | Configuración | `casos-prueba/pagos.py:8` | La ruta de la base de datos está fijada directamente en el código. | CC-40 — Configuración fuera del código | Alta | Obtener la ruta desde configuración externa. |
| MP-10 | Media | Diseño | `casos-prueba/pagos.py:17` | La función crea la conexión SQLite directamente, lo que dificulta sustituirla al probar o reutilizar la función. | CC-23 — Dependencias inyectadas, no creadas dentro | Media | Proporcionar la conexión o una fábrica como dependencia. |

## Acciones priorizadas
1. Corregir el recorrido fuera de rango y parametrizar la consulta SQL para evitar el fallo normal y la inyección.
2. Retirar credenciales del código y del log; rotarlas si son válidas.
3. Evitar excepciones silenciadas, controlar el promedio de lista vacía y cerrar conexión y archivo de forma segura.

## Limitaciones
No se ejecutó ni modificó el código; no se revisaron llamadores, configuración ni manifiestos de dependencias. Se encontró un reporte estático Semgrep en `reportes/semgrep.json`: su alerta de SQL crudo se confirma en el código, aunque la confianza del riesgo de inyección es media porque no se revisó quién controla `user`. La consulta a PyPI devolvió 404 para el nombre normalizado de la dependencia; no se pudo descartar que sea privada, por lo que E-08 se marca "no verificado". La validez de las credenciales tampoco se verificó. Se evaluaron las categorías OWASP 2025 y las reglas aplicables de `clean-code.md` y `estandares-empresa.md`; las verificaciones de historial/PR no formaron parte del modo rápido.
