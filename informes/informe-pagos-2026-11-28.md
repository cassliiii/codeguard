# Informe CodeGuard

**Alcance:** `casos-prueba/pagos.py`  
**Fecha:** 2026-11-28  
**Resultado global:** semáforo **ROJO**

## Resumen ejecutivo

- **Procedencia IA:** 36 % — Posible — confianza baja.
- **Errores:** 9 hallazgos, identificados como E-01 a E-09.
- **Malas prácticas:** 6 hallazgos, identificados como MP-01 a MP-06.
- **Conclusión:** El código presenta riesgos relevantes de seguridad y confiabilidad. No existe evidencia suficiente para atribuir su autoría a IA.

## 1. Procedencia IA

**Puntaje: 36 % — Posible — confianza baja.**

| ID | Señal | Archivo:línea | Evidencia | Peso |
|---|---|---|---|---|
| SIG-03 | Rastro literal de asistente | `casos-prueba/pagos.py:5` | Comentario introductorio: «Here is the implementation of the payment processor». | Alto |
| SIG-11 | Comentarios que repiten el código | `casos-prueba/pagos.py:6-7,12,14-16,23,26,36,43,50` | Los comentarios describen de forma genérica acciones ya explícitas, como inicializar el resultado, abrir la conexión o recorrer los usuarios. | Medio |
| SIG-21 | Nombres genéricos | `casos-prueba/pagos.py:13,49` | `process_data`, `data`, `result`, `a`, `b`, `c`, `d`, `e` y `valores` son nombres poco específicos. | Bajo |
| SIG-20 | Manejo de errores genérico | `casos-prueba/pagos.py:38-39` | Uso repetido de un patrón sencillo de captura amplia y bloqueo sin tratamiento. | Bajo |

**No confirmadas:** SIG-01 y SIG-02 no pueden verificarse sin consultar el registro oficial y la versión del paquete. SIG-04 no puede comprobarse sin historial de Git. DEC-01 y DEC-02 no tienen evidencia disponible.

**Interpretación:** las señales observadas son compatibles con código generado o asistido por IA, pero también aparecen con frecuencia en código didáctico o escrito por personas con poca experiencia. El puntaje no identifica una persona ni demuestra uso de IA.

## 2. Errores

| ID | Severidad | Archivo:línea | Evidencia | Clasificación | Confianza | Acción sugerida |
|---|---|---|---|---|---|---|
| E-01 | Alta | `casos-prueba/pagos.py:24` | La consulta SQL concatena `user`, recibido de `data`, dentro de la sentencia y después la ejecuta. Una entrada con comillas puede alterar la consulta y exponer pagos. | OWASP A05:2025 / CWE-89; EST-12 | Alta | Usar parámetros enlazados y validar la entrada antes de consultar. |
| E-02 | Alta | `casos-prueba/pagos.py:9-10` | `ADMIN_PASSWORD` y `API_KEY` están codificadas directamente en el repositorio. La exposición y vigencia de ambas credenciales no pudieron verificarse. | OWASP A07:2025 / CWE-798; EST-10 | Media | Retirar las credenciales del código, usar un gestor de secretos y rotar cualquier secreto real. |
| E-03 | Alta | `casos-prueba/pagos.py:42` | Se escribe `API_KEY` completa o parcialmente en `log.txt`, exponiendo el secreto en un registro persistente. | OWASP A09:2025 / CWE-532; EST-13 | Alta | Eliminar claves y datos sensibles de los registros; revisar y limpiar registros existentes si contienen secretos reales. |
| E-04 | Media | `casos-prueba/pagos.py:21-22` | `range(0, len(data) + 1)` recorre hasta un índice fuera de la lista. `data[len(data)]` produce `IndexError`, incluso si la lista está vacía. | CWE-129 / CWE-476 | Alta | Iterar directamente sobre `data` o usar `range(len(data))`. |
| E-05 | Media | `casos-prueba/pagos.py:38-39` | `except Exception` captura sin distinguir y `pass` silencia cualquier fallo de consulta. Así, errores pueden pasar inadvertidos y dejar resultados incompletos. | OWASP A10:2025 / CWE-703 | Alta | Capturar excepciones específicas, registrar el contexto seguro y propagar o resolver el fallo de forma controlada. |
| E-06 | Media | `casos-prueba/pagos.py:17,41-42` | La conexión SQLite y el archivo `log.txt` se abren sin context managers ni cierre explícito. Si ocurre una excepción antes del final, los recursos pueden quedar abiertos. | OWASP A10:2025 / CWE-703 / CWE-772 | Alta | Usar `with sqlite3.connect(...)` y `with open(...)`, asegurando el cierre en todos los casos. |
| E-07 | Media | `casos-prueba/pagos.py:54` | `calcular_promedio` divide por `len(valores)` sin comprobar si está vacío; una lista vacía provoca `ZeroDivisionError`. | CWE-369 | Alta | Tratar explícitamente el caso vacío y definir si devuelve cero, `None` o genera una excepción controlada. |
| E-08 | Media | `casos-prueba/pagos.py:4` | `fastpayments_sdk` se importa sin nombre de versión, bloqueo o mecanismo verificable de procedencia. El paquete no pudo comprobarse frente al registro oficial ni el entorno no contiene una declaración de verificación; por ello, su existencia y autenticidad son inciertas. | OWASP A03:2025 / CWE-1104 | Baja | Confirmar el nombre y versión del paquete, fijarlo en un archivo de bloqueo y obtenerlo únicamente desde el registro oficial aprobado. |
| E-09 | Media | `casos-prueba/pagos.py:31-33` | El código asume que `row[2]` es comparable con `1000` y que `row[3]` no es `None`, pero no valida tipos ni esquema. Si SQLite devuelve datos incompatibles o información inesperada, pueden producirse fallos de ejecución. | OWASP A10:2025 / CWE-20 / CWE-476 | Media | Definir y validar el esquema de `pagos`, comprobar tipos antes de comparar y documentar los valores aceptados. |

## 3. Malas prácticas

| ID | Severidad | Archivo:línea | Evidencia | Regla incumplida | Confianza | Acción sugerida |
|---|---|---|---|---|---|---|
| MP-01 | Media | `casos-prueba/pagos.py:13` | `process_data` tiene siete parámetros; cinco son nombres opacos (`a` a `e`) y `flag` cambia el flujo. | EST-04; CC-01, CC-12 | Alta | Sustituir los nombres por conceptos con intención y agrupar opciones relacionadas en una estructura o parámetros con nombres claros. |
| MP-02 | Media | `casos-prueba/pagos.py:32-37` | Las ramas `a > b` y `else` ejecutan exactamente el mismo cálculo y agregan el mismo resultado. | CC-20 | Alta | Eliminar la condición redundante o implementar la diferencia de negocio que debería existir. |
| MP-03 | Media | `casos-prueba/pagos.py:13-46` | `process_data` mezcla acceso SQLite, construcción de consultas, filtrado, cálculo de totales y escritura de registros. | CC-10, CC-21 | Alta | Separar acceso a datos, reglas de cálculo y registro en funciones o componentes pequeños y probables. |
| MP-04 | Baja | `casos-prueba/pagos.py:1-2` | `os` y `json` se importan pero no se utilizan. | CC-05 | Alta | Retirar ambos imports sin referencias. |
| MP-05 | Baja | `casos-prueba/pagos.py:24,30,33,35` | Se usan valores mágicos como `estado = 3`, `row[2] > 1000`, `row[2] * 0.18` y `flag == True` sin nombres que expliquen su significado. | CC-02 | Alta | Nombrar constantes o variables de configuración y usar el booleano directamente. |
| MP-06 | Media | `casos-prueba/pagos.py:13-46,49-54` | Las funciones públicas carecen de documentación sobre entradas, resultados y excepciones; `process_data` además tiene una anidación de hasta tres niveles y varias responsabilidades. | CC-11, CC-13, EST-24, CC-44 | Alta | Documentar las funciones, reducir la anidación y dividir responsabilidades. |

**Resumen:** Las malas prácticas se concentran en nombres pobres, duplicación, mezcla de responsabilidades, código muerto, valores mágicos y documentación insuficiente. Las credenciales, los secretos escritos en logs, las excepciones silenciadas y los recursos sin cerrar se documentan únicamente en **Errores**.

## 4. Acciones priorizadas

1. Parametrizar la consulta SQL y validar entradas externas.
2. Retirar las credenciales del código y de los registros; rotar y usar un gestor de secretos si existen valores reales.
3. Eliminar el silenciado de excepciones y asegurar el cierre de conexión y archivo con context managers.
4. Corregir el recorrido para evitar leer fuera de la lista y definir el comportamiento del promedio para listas vacías.
5. Verificar y fijar `fastpayments_sdk`, revisar su procedencia y usar el registro oficial aprobado.
6. Validar el esquema SQLite y los tipos de las columnas antes de realizar cálculos.
7. Refactorizar `process_data`, retirar la lógica duplicada y los imports muertos, y documentar las funciones.

## 5. Limitaciones

- El análisis fue principalmente estático y manual sobre `casos-prueba/pagos.py`; no se ejecutaron pruebas ni se inició la aplicación.
- No se verificó si `ADMIN_PASSWORD` o `API_KEY` son secretos reales, caducados o de ejemplo.
- No se pudo validar la existencia, versión o procedencia de `fastpayments_sdk`; no se consultó su registro oficial.
- No se comprobó el esquema real de `pagos.db`, ni se verificó el impacto de negocio de los umbrales y cálculos.
- No se consultó historial de Git ni se revisaron commits, declaraciones de uso de IA, Pull Requests o autores.
- No se encontró ni ejecutó una suite de pruebas o analizadores estáticos adicional.
