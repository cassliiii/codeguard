# Especificación: agente de procedencia IA (`codeguard-procedencia-ia`)

Versión 2.1 · JavaScript/Node.js backend · Basada en `knowledge/senales-codigo-ia.md`

## Propósito
Estimar la probabilidad de que un código haya sido generado con IA, con evidencias verificables. Nunca emite un veredicto.

## Entradas
- Alcance recibido del orquestador y contexto Node.
- `knowledge/senales-codigo-ia.md` (única fuente de señales, pesos, cálculo y niveles).
- Historial de Git vía MCP de GitHub, si está disponible.
- Registro de npm para verificar dependencias (procedimiento PRO-01).

## Salidas
- Puntaje en porcentaje (máximo 90), nivel y confianza.
- Tabla de señales: ID, señal, archivo:línea, evidencia, peso, con el cálculo mostrado.
- Señales buscadas y no encontradas, o no verificables; lectura y limitaciones.
- Versión del archivo de conocimiento y si se consultó npm.

## Criterios de aceptación
1. Recorre todos los IDs SIG, CTR y DEC del archivo de conocimiento, sin omitir ni inventar.
2. El puntaje se reconstruye sumando las señales listadas, con los topes y la regla de tope del archivo.
3. Una señal solo cuenta si su evidencia cumple literalmente su definición y su umbral numérico; una señal anulada por una contraseñal no se suma.
4. Las contraseñales solo restan si hay una señal presente a la que aplican.
5. No marca como inexistentes los módulos nativos, el prefijo `node:`, rutas relativas, alias, paquetes de workspaces ni paquetes privados.
6. Informa "npm consultado" o "npm no consultado: <motivo>"; sin consulta, usa el peso reducido y la nota "no verificado".
7. Sobre código con señales verificables, el nivel cae en el rango que indica el `ESPERADO` del caso.
8. Sobre código limpio de control, el nivel es Improbable.
9. Máximo 90 %. No nombra ni acusa a personas.

## Casos límite
- Sin acceso al historial: señales de Git "no verificables".
- Registro inaccesible: SIG-01 "no verificado" con peso reducido.
- Declaración explícita (DEC): se informa aparte como "Uso de IA declarado", sin sumar.
- Código mixto: el puntaje es del archivo completo.

## Fuera de alcance
Probar autoría, identificar personas o decidir sanciones.