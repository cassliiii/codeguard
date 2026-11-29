# Leer el informe

El informe es un archivo Markdown en `informes/`. Tiene siempre la misma estructura.

## Estructura

| Sección | Qué contiene |
| --- | --- |
| Cabecera | Alcance revisado y excluido, fecha, modo, versión de cada archivo de `knowledge/`, contexto Node |
| Resumen | Semáforo y motivo, conteos por severidad, procedencia IA, resultado de las herramientas |
| 1. Procedencia IA | Puntaje, nivel, confianza, señales con evidencia, cálculo y limitaciones |
| 2. Errores | Tabla de hallazgos con severidad, OWASP y CWE, línea, evidencia, fuente, confianza y acción |
| 3. Malas prácticas | Tabla con medición, fuente y acción |
| No confirmados | Solo en modo verificado: hallazgos que aparecieron en una de tres pasadas |
| Acciones priorizadas | Qué corregir primero |
| Limitaciones | Lo que no se pudo verificar |

## Ejemplo (fragmento real de una corrida)

<TerminalDemo name="informe" />

El mismo fragmento en Markdown:

```markdown
## Resumen
Semáforo: ROJO. Hay errores críticos y altos con confianza media o alta.
Procedencia IA: 54 %, posible, confianza alta
Errores: 16 (2 críticas, 7 altas, 6 medias, 1 baja)
Malas prácticas: 8 (3 medias, 5 bajas)
Semgrep: 1 alerta recibida, 1 confirmada, 0 descartadas

## 2. Errores
| ID | Severidad | Clasificación | Archivo:línea | Evidencia | Confianza |
| ERR-01 | Crítica | OWASP A05:2025 / CWE-89 | pagos.js:23 | La consulta concatena req.params.usuario en SQL | Alta |
| ERR-03 | Crítica | OWASP A05:2025 / CWE-78 | pagos.js:51 | exec() con req.query.archivo concatenado | Alta |
| ERR-13 | Alta | OWASP A07:2025 / CWE-798 | pagos.js:13-14 | postgres://admi…:Sup3…@… | Alta |
```

Observa que los secretos aparecen enmascarados (primeros 4 caracteres y "…").

## Cómo se decide el semáforo

| Semáforo | Condición |
| --- | --- |
| <span class="badge rojo">ROJO</span> | Un error Crítico o Alto con confianza Media o Alta |
| <span class="badge ambar">ÁMBAR</span> | Errores Medios con confianza Media o Alta, o 3 o más malas prácticas Medias |
| <span class="badge verde">VERDE</span> | Todo lo demás |

La procedencia IA **no** influye en el semáforo. Es información, no un criterio de calidad.

## Cómo leer la procedencia IA

| Nivel | Puntaje | Qué significa |
| --- | --- | --- |
| Improbable | 0 a 29 % | No hay señales relevantes |
| Posible | 30 a 59 % | Hay señales, pero no concluyentes |
| Probable | 60 a 79 % | Hay señales verificables, como un paquete inexistente |
| Muy probable | 80 a 90 % | Varias señales verificables coinciden |

El máximo es 90 %. Sin una señal verificable (paquete inexistente, API inventada, residuo literal de asistente) o una declaración explícita, el puntaje no supera 59 %. Es una estimación del archivo, no una prueba de autoría.

## Cómo leer la confianza

Una fila marcada **observación** tiene confianza Baja: depende de supuestos o de algo no verificado. Se muestra para que la revises, pero no cambia el semáforo.

## Qué hacer con un hallazgo

1. Abre el archivo en la línea indicada y confirma el fragmento.
2. Revisa el código alrededor: ¿hay una validación o un control que el agente no vio?
3. Si es real, aplica la acción sugerida y vuelve a ejecutar.
4. Si es un falso positivo, regístralo (ver [Personalización](/personalizacion)) para mejorar las reglas.
