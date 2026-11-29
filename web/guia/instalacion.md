# Instalación

## Requisitos

| Necesitas | Para qué | Obligatorio |
| --- | --- | --- |
| Node.js LTS y npm | Pruebas, ESLint y npm audit | Sí |
| Git | Clonar y versionar | Sí |
| VS Code con GitHub Copilot | Agentes de Copilot (modo 3) | Solo modo 3 |
| Cuenta de GitHub | MCP de GitHub y flujo de pull requests | Solo modo 3 y CI |
| Python (`pip`) o Docker | Semgrep | Opcional |

## Estructura del repositorio

```text
codeguard/
├─ .github/
│  ├─ agents/                 # orquestador y tres agentes (*.agent.md)
│  ├─ workflows/              # análisis en pull requests
│  └─ pull_request_template.md
├─ .vscode/mcp.json           # MCP de GitHub
├─ knowledge/                 # única fuente de reglas
│  ├─ senales-codigo-ia.md
│  ├─ owasp-top10.md
│  ├─ clean-code.md
│  └─ estandares-empresa.md   # lo que edita cada equipo
├─ specs/                     # contratos para calificar los informes
├─ casos-prueba/              # caso con errores sembrados y caso limpio
├─ scripts/analizar.ps1       # genera los reportes
├─ reportes/                  # salida de herramientas (no se versiona)
├─ informes/                  # informes de CodeGuard
├─ docs/                      # PROMPT.md y guías
├─ eslint.config.js
└─ package.json
```

## Paso 1: dependencias

```bash
npm install
```

Instala ESLint y `eslint-plugin-security`. Comprueba con `npm test` que las 8 pruebas pasan.

## Paso 2: configurar el MCP de GitHub (solo modo 3)

Crea `.vscode/mcp.json`:

```json
{
  "servers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/"
    }
  }
}
```

Al arrancar el servidor, VS Code te pide iniciar sesión con GitHub (OAuth). Cada persona del equipo lo hace en su equipo.

::: tip Comprobación
Abre el chat de Copilot, elige un agente y pregunta por el último commit del repositorio. Si responde con datos reales, el MCP funciona.
:::

## Paso 3: activar los agentes

1. Copia los cuatro archivos `*.agent.md` en `.github/agents/`.
2. Recarga la ventana de VS Code: `Ctrl+Shift+P` y "Developer: Reload Window".
3. Abre el selector de agentes del chat y busca `codeguard`.

Si no aparece, revisa que el archivo termine en `.agent.md`, que la cabecera YAML sea válida (un texto con dos puntos seguidos de espacio debe ir entre comillas) y que estés en la rama donde están los archivos.

## Paso 4: herramientas de análisis (opcional pero recomendado)

::: code-group

```bash [ESLint]
npm run lint        # revisión en pantalla
npm run lint:json   # escribe reportes/eslint.json
```

```bash [Semgrep]
pip install semgrep
semgrep scan --config p/javascript --config p/nodejs --config p/security-audit \
  --metrics=off --json --output reportes/semgrep.json casos-prueba
```

```bash [npm audit]
npm run audit:json  # escribe reportes/npm-audit.json
```

:::

Los nombres de los conjuntos de reglas de Semgrep deben confirmarse en `semgrep.dev/explore`. En Windows nativo, Semgrep puede no funcionar: usa Docker o ejecútalo en un workflow de GitHub Actions.

## Paso 5: todo en uno

```powershell
.\scripts\analizar.ps1 -Ruta src
```

Genera los reportes disponibles en `reportes/`. Si PowerShell bloquea el script, ejecuta antes `Set-ExecutionPolicy -Scope Process Bypass`.

## Archivos ignorados

```text
node_modules/
.env
.env.*
*.log
reportes/*
!reportes/.gitkeep
```

Decide según la política de tu organización si `informes/` se versiona: puede contener fragmentos de código.
