# Genera reportes/ con ESLint, npm audit y Semgrep. Uso: .\scripts\analizar.ps1 [-Ruta casos-prueba]
param([string]$Ruta = "casos-prueba")
$ErrorActionPreference = "Continue"
New-Item -ItemType Directory -Force -Path reportes | Out-Null

Write-Host "1/3 ESLint"
npx eslint $Ruta -f json -o reportes/eslint.json

Write-Host "2/3 npm audit"
if (Test-Path package-lock.json) { npm audit --json > reportes/npm-audit.json }
else { Write-Host "Sin package-lock.json: se omite npm audit" }

Write-Host "3/3 Semgrep"
$cfg = @("--config","p/javascript","--config","p/nodejs","--config","p/security-audit","--metrics=off")
if (Get-Command semgrep -ErrorAction SilentlyContinue) {
  semgrep scan @cfg --json --output reportes/semgrep.json $Ruta
} elseif (Get-Command docker -ErrorAction SilentlyContinue) {
  docker run --rm -v "${PWD}:/src" semgrep/semgrep semgrep scan @cfg --json --output /src/reportes/semgrep.json /src/$Ruta
} else {
  Write-Host "Semgrep no disponible: se omite (el agente lo declarará)"
}
Write-Host "Listo: revisa la carpeta reportes/"