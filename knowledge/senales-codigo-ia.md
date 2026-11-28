Versión: 1.0 — Fecha: 2026-11-28

# Señales de código generado con IA

Base de conocimiento para el agente de procedencia IA. Ninguna señal prueba por sí sola que un código sea de IA, y personas con experiencia también escriben código limpio y bien comentado. Todo se usa como probabilidad con evidencias, nunca como veredicto. Esta lista es una guía práctica, no una verdad científica: revísala con tus propios casos de prueba.

Cómo citar: usa el identificador, por ejemplo "SIG-01".

## Señales de peso alto

| ID | Señal | Cómo verificarla | Falsos positivos posibles |
| --- | --- | --- | --- |
| SIG-01 | Dependencias inexistentes | Buscar cada paquete importado en su registro oficial (PyPI, npm, Maven). Si no existe, es señal fuerte de alucinación | Paquetes privados de la organización; paquetes eliminados recientemente |
| SIG-02 | Funciones, métodos o parámetros inventados | Comparar con la documentación oficial de la librería: llamadas a funciones que no existen en esa versión | Versión distinta a la documentada; extensiones propias |
| SIG-03 | Restos literales de un asistente | Frases como "Here is the code", "as an AI language model", "puedes ajustar según tus necesidades", o placeholders como `# TODO: implement`, `pass`, `...` sin implementar | Código de plantilla de tutoriales |
| SIG-04 | Commit único y grande | En el historial: un solo commit que añade un módulo completo (cientos de líneas) sin iteraciones previas, y mensaje genérico | Importación de código existente; copia desde otro repositorio |

## Señales de peso medio

| ID | Señal | Cómo verificarla | Falsos positivos posibles |
| --- | --- | --- | --- |
| SIG-10 | Estilo distinto al resto del repo | Comparar nomenclatura, formato, estructura y nivel de comentarios con otros archivos del mismo proyecto | Varios autores; código tomado de otro proyecto |
| SIG-11 | Comentarios que repiten el código | Comentarios como `# incrementa el contador` sobre `contador += 1`, en casi todas las líneas | Estilo didáctico de cursos o tutoriales |
| SIG-12 | Docstrings uniformes y exhaustivos | Todas las funciones con docstring del mismo formato (parámetros, retorno, ejemplos), incluso las triviales | Generadores de documentación; normas internas estrictas |
| SIG-13 | Autor sin historial previo en ese componente | En el historial: quien aporta el módulo no ha tocado nada similar antes | Personal nuevo; reorganización de equipos |

## Señales de peso bajo

| ID | Señal | Cómo verificarla | Falsos positivos posibles |
| --- | --- | --- | --- |
| SIG-20 | Manejo de errores genérico y repetitivo | `try/except Exception` o `catch (e)` en casi todas las funciones, con el mismo mensaje | Práctica común de principiantes |
| SIG-21 | Nombres genéricos | Abundancia de `data`, `result`, `helper`, `process_data` | Falta de criterio al nombrar |
| SIG-22 | Sobreingeniería | Clases, interfaces o patrones que el problema no necesita | Diseño anticipado deliberado |
| SIG-23 | Uniformidad "demasiado perfecta" | Simetría y regularidad que no aparecen en el resto del repositorio | Formateadores automáticos y linters |

## Señales de declaración (no son detección)

| ID | Señal | Cómo verificarla |
| --- | --- | --- |
| DEC-01 | Trailer `Co-authored-by` de un asistente o mención de IA en el mensaje de commit | Revisar el historial del commit |
| DEC-02 | Declaración de uso de IA en la descripción del Pull Request (EST-23) | Revisar la plantilla del PR |

Si existe declaración, úsala como evidencia directa y anótalo en el informe. Si no existe y las señales son altas, mencionarlo como observación de proceso, no como acusación.

## Cómo calcular el puntaje

Guía orientativa para razonar, no una fórmula exacta:

1. Cada señal de peso alto confirmada aporta entre 20 y 30 puntos.
2. Cada señal de peso medio aporta entre 8 y 15 puntos.
3. Cada señal de peso bajo aporta entre 2 y 5 puntos.
4. Un máximo de 90: nunca se declara certeza.
5. Si no hay ninguna señal alta, el puntaje no debe superar 55.
6. Si hay declaración explícita de uso de IA (DEC-01 o DEC-02), se informa como "declarado" y el puntaje pasa a describir qué proporción del código parece generada.

## Niveles

| Puntaje | Nivel |
| --- | --- |
| 0 a 29 | Improbable |
| 30 a 59 | Posible |
| 60 a 79 | Probable |
| 80 a 90 | Muy probable |

## Reglas de uso

- Siempre presentar las señales encontradas y las buscadas pero no encontradas.
- Hablar del código, nunca acusar a una persona.
- Anotar en "Limitaciones" lo que no se pudo verificar (por ejemplo, si no hubo acceso al historial de Git).
- Código mixto (escrito por una persona y editado con IA, o al revés) es común: indica que el resultado es una estimación del archivo completo y no de cada línea.