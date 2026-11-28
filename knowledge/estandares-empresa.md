Versión: 1.0 — Fecha: 2026-11-28

# Estándares de la organización

IMPORTANTE: este archivo es una plantilla inicial con valores razonables por defecto. Reemplázalo con los estándares reales de tu organización o del curso. Cuando una regla de aquí contradiga a `clean-code.md`, manda este archivo.

Cómo citar: usa el identificador, por ejemplo "EST-03".

## Código y estilo

| ID | Estándar | Valor |
| --- | --- | --- |
| EST-01 | Convención de nombres | Variables y funciones en `snake_case` (Python) o `camelCase` (JavaScript, Java); clases en `PascalCase`; constantes en `MAYUSCULAS_CON_GUION_BAJO` |
| EST-02 | Longitud máxima de función | 40 líneas |
| EST-03 | Complejidad ciclomática máxima | 10 |
| EST-04 | Parámetros máximos por función | 4 |
| EST-05 | Idioma de nombres y comentarios | Definir (español o inglés) y no mezclar |
| EST-06 | Formateo automático | Obligatorio: Black o Prettier, según el lenguaje |

## Seguridad

| ID | Estándar | Valor |
| --- | --- | --- |
| EST-10 | Secretos | Prohibido guardar credenciales, tokens o claves en el repositorio; usar variables de entorno o un gestor de secretos |
| EST-11 | Dependencias | Versiones fijadas con archivo de bloqueo; solo registros oficiales; revisar cada dependencia nueva |
| EST-12 | Entradas externas | Toda entrada del usuario se valida; las consultas a base de datos usan parámetros, nunca concatenación |
| EST-13 | Registros (logs) | Sin datos personales ni secretos en los logs |

## Calidad y proceso

| ID | Estándar | Valor |
| --- | --- | --- |
| EST-20 | Pruebas | Todo código nuevo incluye pruebas; cobertura mínima de 70 % en lógica de negocio |
| EST-21 | Revisión de código | Todo cambio pasa por Pull Request con al menos una persona revisora |
| EST-22 | Mensajes de commit | Descriptivos; un cambio lógico por commit |
| EST-23 | Declaración de uso de IA | El Pull Request indica si se usó IA para generar código y en qué partes; el código generado se revisa con el mismo rigor que el escrito a mano |
| EST-24 | Documentación | README con instrucciones de instalación y uso; funciones públicas documentadas |

## Cómo se usa este archivo

- El agente de malas prácticas compara el código contra estas reglas y cita el identificador.
- El agente de errores usa EST-10 a EST-13 como criterio de seguridad de la organización.
- El agente de procedencia IA puede usar EST-23: si el PR no declara uso de IA y las señales son altas, se menciona como observación de proceso, sin acusar a nadie.