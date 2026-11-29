# Malas prácticas

Fuente única: `knowledge/clean-code.md`, con los valores de `knowledge/estandares-empresa.md` cuando los sobrescriben.

## Reglas generales

- Una mala práctica es un problema de **mantenibilidad**. Nunca supera la severidad Media. Si provoca un fallo o una vulnerabilidad, es un error (ERR) y no se repite aquí.
- Un umbral solo se reporta con la medición real y la función citada.
- **Condición de aplicación:** es hallazgo solo si (1) se midió u observó, (2) el proyecto no declara una convención distinta a propósito, y (3) no es código generado ni de terceros.

## Umbrales y su origen

| ID | Práctica | Umbral | Origen |
| --- | --- | --- | --- |
| CC-01 | Complejidad cognitiva por función | mayor que 15 | <span class="badge of">OF</span> Biome |
| CC-02 | Complejidad ciclomática | mayor que 20 | <span class="badge of">OF</span> ESLint `complexity` |
| CC-03 | Anidamiento de bloques | mayor que 4 | <span class="badge of">OF</span> ESLint `max-depth` |
| CC-04 | Callbacks anidados | 3 o más niveles | <span class="badge cp">CP</span> |
| CC-05 | Parámetros por función | mayor que 3 | <span class="badge of">OF</span> ESLint `max-params` |
| CC-06 | Longitud de función | mayor que 50 líneas | <span class="badge of">OF</span> ESLint `max-lines-per-function` |
| CC-07 | Longitud de archivo | mayor que 300 líneas | <span class="badge of">OF</span> ESLint `max-lines` |
| CC-08 | Literales repetidos | 3 repeticiones o más | <span class="badge cp">CP</span> |
| CC-09 | Código duplicado | 6 líneas o más, 3 veces o más | <span class="badge cp">CP</span> |

## Prácticas por área

| Área | IDs | Qué revisa |
| --- | --- | --- |
| Higiene del lenguaje | CC-10 a CC-18 | Código sin uso, `var`, `==`, ternarios anidados, `async` sin `await`, nombres genéricos, comentarios, módulos mezclados, APIs deprecadas |
| Errores y registro | CC-19 a CC-21 | `throw` de valores que no son `Error`, manejo de errores disperso, `console.log` como logger |
| Estructura y configuración | CC-22 a CC-26 | Lógica de negocio en el controlador, estructura por componentes, configuración dispersa, estado global, cierre ordenado del proceso |
| Dependencias y pruebas | CC-27, CC-28 | Lockfile, versiones fijas, pruebas ausentes o parciales |
| Fuera de catálogo | CC-99 | Severidad Baja |

## Ejemplos

::: code-group

```js [CC-19: throw de un string]
// Mala práctica
throw 'no autorizado';

// Mejor
class NoAutorizadoError extends Error {
  constructor() { super('no autorizado'); this.status = 401; }
}
throw new NoAutorizadoError();
```

```js [CC-05: demasiados parámetros]
// Mala práctica (5 parámetros)
function resumen(pagos, usuario, moneda, desde, hasta) { /* ... */ }

// Mejor
function resumen({ pagos, usuario, moneda, desde, hasta }) { /* ... */ }
```

```js [CC-21: logging]
// Mala práctica
console.log('revisar a mano');

// Mejor (logger estructurado, por ejemplo pino)
logger.info({ usuario, monto }, 'pago requiere revisión manual');
```

:::

## Estándares de la empresa (EST)

`estandares-empresa.md` es una plantilla con 24 estándares editables: versión de Node, módulos, linter, formato, validación, logging, secretos, configuración, errores, pruebas, dependencias, complejidad, estructura, commits, pull requests, documentación, producción, **declaración de uso de IA (EST-23)** y **revisión del código generado con IA (EST-24)**. Cada valor es por defecto y se reemplaza por el de la organización. Ver [Personalización](/personalizacion).

## Deduplicación

Lo que ya es error no se repite como mala práctica. Por ejemplo, un `console.log` que escribe un token es un error de registro (ERR-22), no una mala práctica de logging (CC-21). Las APIs deprecadas se reportan aquí (CC-18) y se citan como señal débil en procedencia sin duplicar el hallazgo.
