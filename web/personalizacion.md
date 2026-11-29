# Personalización

CodeGuard está pensado para que cada equipo lo adapte **sin tocar los agentes**. Lo que se edita es `knowledge/`, y casi siempre solo `estandares-empresa.md`.

## Qué edita cada equipo

| Archivo | Quién lo edita | Cuándo |
| --- | --- | --- |
| `knowledge/estandares-empresa.md` | Cada equipo u organización | Siempre: umbrales y políticas propias |
| `knowledge/clean-code.md`, `owasp-top10.md`, `senales-codigo-ia.md` | Mantenedores del núcleo | Con versión nueva y registro de cambios |
| `.github/agents/*.agent.md` | Mantenedores del núcleo | Solo si cambia el procedimiento |
| `specs/` y `casos-prueba/` | Quien valide la herramienta | Al añadir casos propios |

## Cambiar un estándar

Cada fila de `estandares-empresa.md` tiene un valor por defecto marcado `[EDITAR]`:

```markdown
| EST-12 | Pruebas | Cobertura mínima 70 % en lógica de negocio [EDITAR]; framework: node:test, Vitest o Jest | Media | [CP] valor inicial |
```

Para usar 85 % y Vitest:

```markdown
| EST-12 | Pruebas | Cobertura mínima 85 % en lógica de negocio; framework: Vitest | Media | Política del equipo |
```

Las reglas de precedencia son simples:

- Un EST que define un umbral **prevalece** sobre el valor por defecto de `clean-code.md`.
- Ningún EST puede relajar un error de seguridad (ERR).
- Si el valor es un por defecto sin editar, el informe lo indica.

## Ajustar el alcance

El orquestador ignora por defecto `node_modules`, `dist`, `build`, `coverage`, `.next`, `out`, `*.min.js`, `*.map`, lockfiles, código generado, `reportes/` e `informes/`, y prioriza cuando hay más de 15 archivos. Un EST puede sobrescribir esas exclusiones y ese límite.

## Declarar el uso de IA

EST-23 pide declarar en el pull request si se usó IA, o que el commit lleve el trailer `Co-authored-by` del asistente. La plantilla del PR ya incluye la casilla:

```markdown
## Declaración de uso de IA (EST-23)
- [ ] No se usó IA para generar código en este cambio.
- [ ] Se usó IA y el código fue revisado línea por línea por una persona.
```

Esa casilla la completa una persona. Si se marcara sola, perdería su valor como declaración.

## Añadir una regla nueva

1. Añade una fila a la tabla correspondiente de `knowledge/` con ID siguiente, patrón, severidad, corrección y origen (`OF`, `ES` o `CP`).
2. Si la regla es de seguridad, indica el CWE y la categoría OWASP.
3. Sube la versión en la cabecera del archivo y anótalo en `CHANGELOG.md`.
4. Ejecuta los casos de prueba para comprobar que no rompe nada (ver [Validación](/validacion)).

Los agentes recorren todos los IDs del archivo, así que no hace falta editarlos.

## Reportar un falso positivo

Un falso positivo es una mejora para el catálogo. Antes de cambiar nada:

1. Guarda el fragmento y el informe.
2. Revisa si la **condición de aplicación** del catálogo debería haberlo descartado (existía un control, o no había camino para el dato).
3. Si la regla es ambigua, precisa su patrón en `knowledge/`. Evita reglas pensadas para un solo caso.
4. Valida con un caso distinto del que motivó el cambio.

## Control de versiones

Cada archivo de `knowledge/` lleva su versión y los informes la citan. Un cambio se acompaña de una entrada en `CHANGELOG.md`:

```markdown
## 2.2 (AAAA-MM-DD)
- owasp-top10.md: nuevo ERR-36 para ...
```
