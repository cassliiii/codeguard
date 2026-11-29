# Inicio rápido

En cinco pasos tendrás un informe sobre el caso de prueba incluido. Necesitas Node.js (versión LTS) y Git.

## 1. Clona el repositorio e instala

::: code-group

```powershell [Windows (PowerShell)]
git clone https://github.com/cassliiii/codeguard.git
cd codeguard
npm install
```

```bash [macOS / Linux]
git clone https://github.com/cassliiii/codeguard.git
cd codeguard
npm install
```

:::

<TerminalDemo name="clonar" />

## 2. Comprueba que las pruebas unitarias pasan

```bash
npm test
```

Debes ver `# pass 8` y `# fail 0`. Node trae su ejecutor de pruebas integrado (`node:test`), así que no hace falta instalar Jest ni Vitest.

<TerminalDemo name="pruebas" />

## 3. Genera los reportes de herramientas

```powershell
.\scripts\analizar.ps1
```

El script ejecuta ESLint, npm audit (si hay `package-lock.json`) y Semgrep (local o con Docker). Si Semgrep no está disponible, se omite y el informe lo declara.

<TerminalDemo name="analizar" />

## 4. Ejecuta CodeGuard

Elige tu ruta ([ver comparación](/guia/modos-de-uso)):

::: code-group

```text [Copilot (ruta 3)]
Selecciona el agente codeguard en el chat y escribe:
revisa casos-prueba/pagos.js
```

```text [Otro asistente (ruta 2)]
Adjunta knowledge/, pagos.js y package.json,
luego pega el prompt de docs/PROMPT.md
```

```powershell [Sin IA (ruta 1)]
npm run lint
# Los reportes ya están en reportes/
```

:::

Así se ve en Copilot (ruta 3):

<TerminalDemo name="rapido" />

## 5. Lee el informe

El informe queda en `informes/informe-pagos-AAAA-MM-DD.md`. Empieza por el **semáforo** y las **acciones priorizadas**. Para interpretar cada sección, ve a [Leer el informe](/guia/informe).

::: warning Antes de empezar con tu propio código
El caso de prueba `pagos.js` tiene errores sembrados a propósito. No lo copies a un proyecto real.
:::

## Y después

- [Instala y configura todo con detalle](/guia/instalacion)
- [Aprende todas las formas de ejecutarlo](/guia/uso)
- [Adapta los estándares a tu equipo](/personalizacion)
