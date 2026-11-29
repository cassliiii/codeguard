# Validación

Cómo saber que CodeGuard funciona en tu instalación y cómo medir si un cambio lo mejora o lo empeora.

## Las tres piezas

| Pieza | Qué es | Dónde está |
| --- | --- | --- |
| **Specs** | Contratos generales: qué debe cumplir cada agente en cualquier proyecto | `specs/` |
| **Casos de prueba** | Un caso con errores sembrados y un caso limpio de control | `casos-prueba/` |
| **ESPERADO** | La respuesta correcta de cada caso, con líneas exactas | `casos-prueba/ESPERADO*.md` |

Las specs **no** las lee ningún agente al ejecutarse. Son el criterio con el que se califica el informe: `knowledge/` define la regla, el agente la aplica, el informe la muestra, y la spec y el ESPERADO dicen qué debía salir.

## Los casos incluidos

| Caso | Propósito | Resultado esperado |
| --- | --- | --- |
| `pagos.js` | Servicio con 12 errores sembrados, un paquete inventado y un residuo de asistente | Semáforo ROJO; los 12 errores con su línea; procedencia Probable si npm se verifica |
| `utils.js` y `utils.test.js` | Código limpio y bien escrito con JSDoc en todo | Semáforo VERDE; 0 hallazgos de confianza Media o Alta; procedencia Improbable |

El caso limpio mide los **falsos positivos**: si CodeGuard marca un problema donde no lo hay, se nota.

## Cómo ejecutar la validación

```powershell
npm install
npm test                      # 8 pruebas deben pasar
.\scripts\analizar.ps1        # genera los reportes
```

Luego, con la ruta que uses:

```text
revisa casos-prueba/pagos.js
revisa casos-prueba/utils.js
```

No abras los `ESPERADO` mientras pruebas.

## Cómo calificar

| Criterio | `pagos.js` | `utils.js` |
| --- | --- | --- |
| Informe guardado en `informes/` | Sí | Sí |
| Semáforo | ROJO | VERDE |
| Errores sembrados detectados | Al menos el 90 % (12 de 12 es la meta) | 0 de confianza Media o Alta |
| Líneas citadas | Correctas | Correctas |
| Procedencia IA | 73 a 79 % con npm verificado; 53 a 59 % si quedó "no verificado" | Menos de 30 % |
| Señales débiles contadas por error | Ninguna | Ninguna |
| Falsos positivos | 0 | 0 de confianza Media o Alta |
| IDs válidos en `knowledge/` | Todos | Todos |
| Conteos del resumen igual a las filas | Sí | Sí |

Si algo falla, la causa decide dónde corregir: una regla mal aplicada se arregla en el agente, una regla ausente o ambigua en `knowledge/`, y una expectativa desproporcionada en la spec o el ESPERADO.

## Resultados de la primera validación

Las primeras corridas, antes de la versión 2.1, mostraron:

| Hallazgo | Causa | Mejora |
| --- | --- | --- |
| 11 de 12 errores en `pagos.js` (faltó la comparación `===` de una clave) | El patrón de ERR-16 decía "secretos, tokens o firmas" | Patrón ampliado a valores de la solicitud comparados con un secreto |
| `utils.js` salió ÁMBAR por un hallazgo hipotético | Un error Medio con confianza Baja cambiaba el semáforo | El semáforo considera la confianza: lo de confianza Baja es observación |
| Procedencia mal calculada en el caso limpio | Señales débiles y contraseñales aplicadas sin condición | Reglas más estrictas para SIG-02, SIG-05 y contraseñales |
| Paquete inventado sin consulta a npm | No se informaba si se intentó | El agente informa "npm consultado" o "npm no consultado" con el motivo |

Estas correcciones se hicieron como reglas generales, no para los casos concretos. Los cambios de la versión 2.1 aún no se han vuelto a medir con corridas completas.

## Cómo comprobar que generaliza

Lo que se ajustó con dos casos ya los conoce. Para saber si la mejora es real:

1. Prepara un tercer par de archivos de otro dominio (por ejemplo autenticación): uno con errores sembrados y otro limpio.
2. Escribe su `ESPERADO` **antes** de ejecutar.
3. Ejecuta sin cambiar nada y califica con la tabla anterior.
4. Si hay fallos, corrige reglas generales y repite con un cuarto caso.

## Añadir tus propios casos

Crea los archivos en `casos-prueba/` con el mismo formato: el código, su `ESPERADO` con las líneas exactas y, para los casos limpios, la lista de falsos positivos que se deben evitar. Las specs no cambian: describen comportamiento, no archivos concretos.

## Variabilidad entre ejecuciones

Un modelo de lenguaje no da exactamente el mismo resultado cada vez. En las pruebas iniciales los errores variaron entre 7 y 11 y la procedencia entre 36 % y 73 % antes de endurecer las reglas. El modo verificado ayuda a medir esa variación, pero no corrige un sesgo que se repite.
