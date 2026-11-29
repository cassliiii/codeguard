# Modo rápido y modo verificado

Son dos formas de ejecutar el análisis. No dependen de tu licencia: dependen de cuánta confianza necesitas en el resultado. Aplican a la [ruta 2 y a la ruta 3](/guia/modos-de-uso). No las confundas con las rutas, que se eligen según la herramienta que tengas.

## Comparación

| | Rápido | Verificado |
| --- | --- | --- |
| Pasadas por agente | 1 | 3, independientes |
| Costo relativo | 1x | Cerca de 3x (consume tu cuota de Copilot o del chat) |
| Qué mide | Nada adicional | Estabilidad: qué hallazgos se repiten |
| Salida extra | Ninguna | Sección "No confirmados" y rango de procedencia |
| Cuándo usarlo | Revisión diaria, pull requests, código pequeño | Cambios críticos, pagos, autenticación, o antes de entregar |
| Cómo pedirlo | `revisa src/pagos.js` | `revisa src/pagos.js modo verificado` |

## Modo rápido

Es el modo por defecto. Cada agente analiza una vez, el orquestador valida los IDs contra `knowledge/`, quita duplicados y calcula el semáforo.

```text
revisa src/pagos.js
```

<TerminalDemo name="rapido" />

Úsalo para el trabajo cotidiano. Es rápido y barato, y para la mayoría de revisiones alcanza.

## Modo verificado

Cada agente analiza **tres veces de forma independiente**, sin ver los resultados de las otras pasadas. Después el orquestador compara.

```text
revisa src/pagos.js modo verificado
```

<TerminalDemo name="verificado" />

### Paso 1: emparejar hallazgos

Dos hallazgos de pasadas distintas son el mismo si coinciden en:

| Criterio | Regla |
| --- | --- |
| Archivo | El mismo |
| Línea | Misma línea, con tolerancia de ±2 |
| Categoría | El mismo ID del catálogo (por ejemplo `ERR-05`) |

### Paso 2: aplicar el acuerdo

| Aparece en | Qué pasa con la confianza | Dónde se muestra |
| --- | --- | --- |
| 3 de 3 pasadas | Conserva la suya, sin subirla | Hallazgos |
| 2 de 3 pasadas | Baja un nivel (Alta a Media, Media a Baja) | Hallazgos, como observación si queda en Baja |
| 1 de 3 pasadas | No se confirma | "No confirmados" |

La severidad no cambia nunca por el acuerdo. Sigue viniendo del catálogo.

### Paso 3: procedencia IA

La probabilidad se calcula en cada pasada. El informe muestra el mínimo, el máximo y usa la **mediana**. Un rango amplio indica que la señal es inestable y que no hay que apoyarse en ese número.

### Ejemplo ilustrativo

```text
Hallazgos
| ID     | Línea | Pasadas | Confianza final |
| ERR-05 | 14    | 3/3     | Alta            |
| ERR-12 | 31    | 2/3     | Media (bajó de Alta) |

No confirmados (1 de 3)
| CC-07  | 52    | 1/3     | Aparece una sola vez; revisar a mano |

Procedencia IA: mediana 48 % (mín. 41 %, máx. 66 %)
```

## Qué no hace

::: warning Límite importante
El acuerdo mide **estabilidad, no corrección**. Si el análisis tiene un sesgo sistemático, por ejemplo una regla que marca un falso positivo, las tres pasadas lo repetirán y parecerá un hallazgo sólido. Por eso el acuerdo 3 de 3 no sube la confianza.
:::

El modo verificado sirve para descartar ruido aleatorio. Para corregir sesgos hay que ajustar `knowledge/` y revisar los casos de prueba.

## Disponibilidad por ruta

| Ruta | Modo verificado |
| --- | --- |
| Ruta 1, sin licencia de IA | No aplica. Las herramientas son deterministas: repetir da el mismo resultado |
| Ruta 2, cualquier asistente | Manual. Abre tres chats nuevos, pega el prompt en cada uno y compara a mano con la regla de emparejamiento. En un solo chat las pasadas son menos independientes |
| Ruta 3, agentes de Copilot | Automático. El orquestador lanza las tres pasadas y consolida |

## Cuál elegir

| Situación | Modo |
| --- | --- |
| Revisión de un pull request normal | Rápido |
| Código que maneja dinero, credenciales o permisos | Verificado |
| Quedó una duda tras una revisión rápida | Verificado sobre ese archivo |
| Te queda poca cuota de Copilot | Rápido |
| Vas a entregar o publicar el informe | Verificado |

::: tip Cuidar la cuota
El modo verificado cuesta cerca del triple. Acótalo a los archivos que importan en vez de a todo el repositorio.
:::
