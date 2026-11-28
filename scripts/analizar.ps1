# Ejecuta Semgrep sobre una ruta y deja el reporte en reportes/semgrep.json
# Uso (desde la raíz del repo):  .\scripts\analizar.ps1 casos-prueba
param(
    [Parameter(Mandatory = $true)][string]$Ruta,
    [string]$Salida = "reportes/semgrep.json"
)

if (-not (Get-Command semgrep -ErrorAction SilentlyContinue)) {
    Write-Error "Semgrep no está instalado. Ejecuta: python -m pip install semgrep"
    exit 1
}

# Evita errores de codificación de caracteres en Windows
$env:PYTHONUTF8 = "1"

New-Item -ItemType Directory -Force -Path (Split-Path $Salida) | Out-Null

semgrep scan --config p/default --json --output $Salida --quiet `
    --exclude reportes --exclude informes $Ruta

if (-not (Test-Path $Salida)) {
    Write-Error "No se generó $Salida"
    exit 1
}

$datos = Get-Content $Salida -Raw -Encoding UTF8 | ConvertFrom-Json
Write-Host ("Reporte guardado en {0}" -f $Salida)
Write-Host ("Hallazgos totales: {0}" -f $datos.results.Count)
$datos.results | Group-Object { $_.extra.severity } |
    ForEach-Object { Write-Host ("  {0}: {1}" -f $_.Name, $_.Count) }