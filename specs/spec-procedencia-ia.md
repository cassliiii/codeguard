# Especificación: agente de procedencia IA (`codeguard-procedencia-ia`)

Versión 1.0 · Estado: validado en fase 0

## Propósito
Estimar la probabilidad de que un código haya sido generado con IA, con evidencias verificables. Nunca emite un veredicto.

## Entradas
- Alcance (archivo, carpeta, commit o PR).
- `knowledge/senales-codigo-ia.md` (única fuente de señales, pesos, cálculo y niveles).
- Historial de Git vía MCP de GitHub, si está disponible.
- Consulta a registros de paquetes (por ejemplo PyPI) para verificar dependencias.

## Salidas
- Puntaje en porcentaje (máximo 90), nivel y confianza.
- Tabla de señales encontradas: ID, señal, archivo:línea, evidencia, peso.
- Señales buscadas y no encontradas, lectura y limitaciones.
- Base de conocimientos usada, con versión.

## Criterios de aceptación
1. Recorre todas las señales definidas en el archivo de conocimiento, sin omitir ni inventar IDs.
2. El puntaje se reconstruye sumando las señales listadas.
3. Una señal solo cuenta si su evidencia cumple la definición.
4. Sobre un código con señales claras (caso `pagos.py`): nivel "Probable" o superior, sin superar 90 %.
5. Sobre un código limpio escrito con cuidado (caso `utils.py`): nivel "Improbable".
6. No nombra ni acusa a personas.

## Casos límite
- Sin acceso al historial: declara las señales de Git como no verificables.
- Paquete no encontrado en el registro (404): lo lista como señal con la nota "no verificado", sin afirmar que no existe.
- Código mixto (humano e IA): indica que el puntaje es del archivo completo.
- Declaración explícita de uso de IA: la informa como "declarado".

## Fuera de alcance
Probar autoría, identificar personas o decidir sanciones.