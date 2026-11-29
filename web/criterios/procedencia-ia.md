# Procedencia IA

Estima la probabilidad de que un código haya sido generado con IA. Es **una probabilidad con evidencia, nunca un veredicto**, con máximo de 90 %. Fuente única: `knowledge/senales-codigo-ia.md`.

Etiquetas de origen: <span class="badge of">OF</span> fuente oficial · <span class="badge es">ES</span> estudio · <span class="badge cp">CP</span> criterio propio.

## Por qué no se confía en el estilo

No existe un detector fiable de código generado con IA. Los estudios de detectores reportan una F1 de aproximadamente 43 a 45 cuando cambia el conjunto de datos, y caídas de exactitud hasta cerca de 0,50 cuando cambia el modelo generador. Por eso CodeGuard prioriza hechos que se pueden comprobar y trata el estilo como evidencia débil.

## Las señales

### Nivel A: hechos verificables (peso alto)

| ID | Señal | Peso | Origen |
| --- | --- | --- | --- |
| SIG-01 | Paquete importado que no existe en npm. Sin poder consultar el registro: "no verificado" con peso 15 | 35 | <span class="badge es">ES</span> Spracklen et al., 2024 |
| SIG-02 | API o método que no existe, con una duda concreta y citada | 30 | <span class="badge cp">CP</span> |
| SIG-03 | Residuo literal de asistente (`// ... rest of the code`, "As an AI", fences de Markdown) | 30 | <span class="badge cp">CP</span> |

La declaración explícita de uso de IA (`Co-authored-by`, `Agent-Logs-Url`, "(aider)") se apoya en <span class="badge of">OF</span> documentación de GitHub y de Aider.

### Nivel B: señales contextuales (suman hasta 30)

| ID | Señal | Peso | Origen |
| --- | --- | --- | --- |
| SIG-04 | Estilo distinto al del resto del repositorio (exige comparar con al menos 2 archivos) | 10 | <span class="badge cp">CP</span> |
| SIG-05 | Archivo de 200 líneas o más en un solo commit, sin iteraciones | 8 | <span class="badge cp">CP</span> |
| SIG-06 | APIs de Node deprecadas (DEP0005, DEP0034, DEP0044) | 6 | <span class="badge of">OF</span> lista de deprecaciones de Node; el peso es <span class="badge cp">CP</span> |
| SIG-07 | Dos o más patrones inseguros típicos (`Math.random` para tokens, `eval`, `exec` con concatenación) | 6 | <span class="badge es">ES</span> Pearce et al. 2021; el peso es <span class="badge cp">CP</span> |
| SIG-08 | Marcadores de ejemplo sin reemplazar (`changeme`, `your-api-key`) | 8 | <span class="badge cp">CP</span> |

### Nivel C: señales débiles (suman hasta 15)

Comentarios que repiten el código, JSDoc uniforme en todas las funciones, nombres genéricos, `try/catch` genérico repetido, estructura simétrica de boilerplate y mezcla de estilos asíncronos. Son rasgos que también produce un humano disciplinado o un formateador, así que **nunca bastan para pasar de "Posible"**.

### Contraseñales (restan)

Formateador o linter configurado, archivo producido por un generador, historial incremental, commits anteriores a 2021, rasgos humanos (typos, jerga local) y un estándar que exige JSDoc.

### Declaración explícita

Si un commit lleva `Co-authored-by` de un asistente, `Agent-Logs-Url` o el sufijo "(aider)", o el PR declara uso de IA, el informe dice "Uso de IA declarado". No suma al puntaje: declarar IA no es una falta.

## Cómo se calcula

```text
Nivel A: suma de pesos
Nivel B: suma, tope 30
Nivel C: suma, tope 15
Restar contraseñales. Mínimo 0, máximo 90
Sin ninguna señal de Nivel A ni declaración: máximo 59
```

| Puntaje | Nivel |
| --- | --- |
| 0 a 29 | Improbable |
| 30 a 59 | Posible |
| 60 a 79 | Probable |
| 80 a 90 | Muy probable |

Una señal cuenta solo si su evidencia cumple literalmente su definición y su umbral numérico. Los pesos, topes y niveles son <span class="badge cp">CP</span> y deben calibrarse con casos de cada organización.

## Verificación de paquetes (PRO-01)

1. Extrae los nombres de `require()`, `import … from` e `import()`.
2. Excluye antes de consultar: módulos nativos (con o sin `node:`), rutas relativas, alias de `tsconfig` o `imports`, paquetes de `workspaces` y paquetes privados.
3. Si el paquete figura en `package-lock.json` con `resolved` e `integrity`, existe.
4. Si no, consulta `https://registry.npmjs.org/<paquete>`. Un 404 genera SIG-01; sin acceso, queda "no verificado".
5. Si existe pero no está en `package.json`, no es SIG-01: es una dependencia no declarada.

```bash
npm view nombre-del-paquete   # 404 si no existe en el registro público
```

## Límites

- No prueba autoría ni identifica personas.
- Un código humano muy limpio puede parecer IA, y uno de IA editado puede parecer humano.
- Código mixto: el puntaje es del archivo completo.