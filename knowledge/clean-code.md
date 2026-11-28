Versión: 1.0 — Fecha: 2026-11-28

# Clean Code y buenas prácticas de programación

Base de conocimiento para el agente de malas prácticas. Reúne principios generalmente aceptados de ingeniería de software (Clean Code, SOLID, refactorización). Los umbrales numéricos son orientativos: si el equipo define otros en `estandares-empresa.md`, esos mandan.

Cómo citar: usa el identificador, por ejemplo "CC-05".

## Nombres y legibilidad

| ID | Regla | Señal de incumplimiento |
| --- | --- | --- |
| CC-01 | Los nombres revelan la intención | Variables como `d`, `tmp`, `data2`, funciones como `process()` o `handle()` sin más contexto |
| CC-02 | Sin números ni textos mágicos | Constantes literales (`if status == 3`, `sleep(86400)`) sin nombre que las explique |
| CC-03 | Convención de nombres consistente | Mezcla de `camelCase` y `snake_case` en el mismo módulo |
| CC-04 | El código se explica solo; los comentarios explican el porqué | Comentarios que repiten lo que hace la línea, o que disculpan código confuso |
| CC-05 | Sin código comentado ni muerto | Bloques comentados, funciones sin referencias, imports sin usar |

## Funciones y clases

| ID | Regla | Señal de incumplimiento |
| --- | --- | --- |
| CC-10 | Una función hace una sola cosa | Función con varias secciones separadas por comentarios; nombre con "y" o "and" |
| CC-11 | Funciones cortas (orientativo: hasta 40 líneas) | Funciones de cientos de líneas |
| CC-12 | Pocos parámetros (orientativo: hasta 4) | Funciones con 6 o más parámetros, o con banderas booleanas que cambian su comportamiento |
| CC-13 | Complejidad ciclomática baja (orientativo: hasta 10) | `if` y bucles anidados a más de 3 niveles |
| CC-14 | Clases con una responsabilidad | Clases "Manager" o "Utils" que hacen de todo |
| CC-15 | Sin efectos secundarios ocultos | Una función llamada `get_x` que además modifica estado o escribe en disco |

## Estructura y diseño

| ID | Regla | Señal de incumplimiento |
| --- | --- | --- |
| CC-20 | Sin duplicación (DRY) | Bloques copiados y pegados con pequeñas variaciones |
| CC-21 | Separación de responsabilidades | Lógica de negocio mezclada con acceso a datos o con presentación |
| CC-22 | Bajo acoplamiento | Módulos que dependen de detalles internos de otros; dependencias circulares |
| CC-23 | Dependencias inyectadas, no creadas dentro | Clases que instancian directamente sus conexiones o servicios, lo que impide probarlas |
| CC-24 | Variables globales y estado compartido mínimos | Estado mutable global usado por varias funciones |

## Manejo de errores

| ID | Regla | Señal de incumplimiento |
| --- | --- | --- |
| CC-30 | Capturar excepciones específicas | `except Exception`, `catch (e)` genérico, `except:` vacío |
| CC-31 | No silenciar errores | Bloque `catch` vacío o que solo hace `pass` |
| CC-32 | Mensajes de error útiles | Mensajes como "error" o "algo salió mal" sin contexto |
| CC-33 | Liberar recursos siempre | Archivos o conexiones abiertas sin `with`, `finally` o equivalente |
| CC-34 | No usar excepciones para el flujo normal | Excepciones como mecanismo de control habitual |

## Configuración, pruebas y documentación

| ID | Regla | Señal de incumplimiento |
| --- | --- | --- |
| CC-40 | Configuración fuera del código | URLs, rutas y credenciales fijas en el código fuente |
| CC-41 | El código nuevo viene con pruebas | Módulos nuevos sin pruebas en el mismo cambio |
| CC-42 | Las pruebas verifican algo | Pruebas sin aserciones, o que solo comprueban que "no falla" |
| CC-43 | Pruebas independientes y repetibles | Pruebas que dependen del orden de ejecución o de datos externos |
| CC-44 | Funciones públicas documentadas | API pública sin descripción de entradas, salidas y errores |

## Criterios de severidad para malas prácticas

| Severidad | Criterio |
| --- | --- |
| Alta | Puede ocultar errores o hace el código muy difícil de cambiar con seguridad (errores silenciados, funciones enormes, ausencia total de pruebas en lógica crítica) |
| Media | Dificulta el mantenimiento (duplicación, acoplamiento, nombres pobres en código central) |
| Baja | Mejora menor (un número mágico aislado, un comentario redundante) |

## Reglas de uso

- Reporta solo lo que se pueda señalar en una línea concreta. Si el mismo problema se repite, agrúpalo en un solo hallazgo con la lista de ubicaciones.
- No reportes preferencias de estilo que no estén en este archivo ni en `estandares-empresa.md`.
- Una mala práctica no es un error: si el código falla, el hallazgo va al agente de errores.