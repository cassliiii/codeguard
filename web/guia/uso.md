# Cómo ejecutarlo

## Con los agentes de Copilot

<TerminalDemo name="rapido" />

Selecciona el agente en el chat y escribe la orden.

| Qué quieres revisar | Orden |
| --- | --- |
| Un archivo | `revisa src/pagos.js` |
| Una carpeta | `revisa src/` |
| Un commit | `revisa el commit a1b2c3d` |
| Un pull request | `revisa el PR 42` |
| Con tres pasadas | `revisa src/pagos.js modo verificado` |

Los agentes también se pueden invocar por separado:

```text
codeguard-errores            revisa src/auth.js
codeguard-malas-practicas    revisa src/
codeguard-procedencia-ia     revisa el PR 42
```

## Alcance y exclusiones

Por defecto el orquestador ignora `node_modules/`, `dist/`, `build/`, `coverage/`, `.next/`, `out/`, `*.min.js`, `*.map`, lockfiles (solo como contexto), código generado y las carpetas `reportes/` e `informes/`. Si nombras un archivo excluido de forma expresa, se audita.

- Cubre `.js`, `.mjs` y `.cjs`. El `.ts` se trata como JavaScript, sin reglas de tipos.
- Con más de 15 archivos de código, prioriza los modificados y los de mayor riesgo (rutas HTTP, autenticación, acceso a datos, configuración) y lista lo no revisado.

## Ejemplo de ciclo de trabajo en un pull request

```text
1. El dev abre el PR con la plantilla (declara si usó IA).
2. El workflow genera reportes de ESLint, npm audit y Semgrep.
3. El dev ejecuta:  revisa los archivos cambiados del PR
4. Lee el semáforo y las acciones priorizadas.
5. Corrige, vuelve a ejecutar y adjunta el informe al PR.
```

## Con otros asistentes (sin licencia de Copilot)

Usa el prompt de `docs/PROMPT.md` junto con los cuatro archivos de `knowledge/`. Para un resultado más fiable, adjunta también los reportes de `reportes/`.

## Orden recomendado

1. `.\scripts\analizar.ps1` para generar evidencia objetiva.
2. Ejecutar CodeGuard en modo rápido.
3. Corregir los hallazgos Alta y Crítica.
4. Ejecutar de nuevo y, si el cambio es crítico, en modo verificado.

## Cuándo usar el modo verificado

<TerminalDemo name="verificado" />

Detalle completo en [Modo rápido y verificado](/guia/rapido-y-verificado).

- Cambios en autenticación, pagos o acceso a datos.
- Antes de una entrega o un release.
- Cuando dos corridas rápidas dan resultados distintos y quieres medir la estabilidad.

Consume tres veces más cuota. Si tu plan es limitado, úsalo solo sobre el archivo más crítico.

## Problemas frecuentes

| Síntoma | Causa probable | Qué hacer |
| --- | --- | --- |
| El agente no aparece | Cabecera YAML inválida o ubicación incorrecta | Revisa `.github/agents/` y recarga la ventana |
| Error 400 de modelo | El modelo elegido no está disponible en tu plan | Deja que Copilot elija el modelo automáticamente |
| Paquetes "no verificados" | La herramienta de web no está activa | Actívala en el selector de herramientas o acepta la nota |
| Sin alertas de Semgrep | No existe `reportes/semgrep.json` | Ejecuta `analizar.ps1`; el informe lo declara |
| El informe no se guarda | Cambios del panel de revisión sin aceptar | Acepta o cierra los cambios previos y vuelve a ejecutar |
