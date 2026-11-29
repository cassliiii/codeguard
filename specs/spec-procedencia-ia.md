# Especificación: agente de procedencia IA (`codeguard-procedencia-ia`)

Versión 2.0 · JavaScript/Node.js backend · Basada en `knowledge/senales-codigo-ia.md` v2.0

## Propósito
Estimar la probabilidad de que un código haya sido generado con IA, con evidencias verificables. Nunca emite un veredicto.

## Entradas
- Alcance (archivo, carpeta, commit o PR).
- `knowledge/senales-codigo-ia.md` (única fuente de señales, pesos, cálculo y niveles).
- Historial de Git vía MCP de GitHub, si está disponible.
- Registro de npm para verificar dependencias (procedimiento PRO-01).

## Salidas
- Puntaje en porcentaje (máximo 90), nivel y confianza.
- Tabla de señales: ID, señal, archivo:línea, evidencia, peso. Cálculo mostrado.
- Señales buscadas y no encontradas, o no verificables; lectura y limitaciones.
- Versión del archivo de conocimiento usada.

## Criterios de aceptación
1. Recorre todos los IDs SIG, CTR y DEC del archivo de conocimiento, sin omitir ni inventar.
2. El puntaje se reconstruye sumando las señales listadas, con los topes y la regla de tope del archivo.
3. Una señal solo cuenta si su evidencia cumple la definición (SIG-04 exige comparación real; SIG-10 exige mínimo 5 funciones).
4. Sobre `pagos.js`: encuentra SIG-01 (línea 7), SIG-03 (línea 70) y SIG-08 (línea 14); nivel Probable (73-79 %) con npm verificado, o Posible (53-59 %) con "no verificado".
5. Sobre `utils.js`: nivel Improbable (menos de 30 %).
6. No marca como inexistentes los módulos nativos ni el prefijo `node:`, rutas relativas, alias o paquetes de workspaces.
7. Máximo 90 %. No nombra ni acusa a personas.

## Casos límite
- Sin acceso al historial: señales de Git "no verificables".
- Registro inaccesible o 404 no concluyente: SIG-01 "no verificado" con peso reducido.
- Declaración explícita (DEC): se informa aparte como "Uso de IA declarado", sin sumar.
- Código mixto: el puntaje es del archivo completo.

## Fuera de alcance
Probar autoría, identificar personas o decidir sanciones.