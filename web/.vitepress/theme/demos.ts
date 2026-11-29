// Tipos de línea: cmd (se escribe), out, dim, ok, warn, err, head
export type Line = { t: 'cmd' | 'out' | 'dim' | 'ok' | 'warn' | 'err' | 'head'; x: string; d?: number }
export type Demo = { titulo: string; prompt: string; nota: string; lineas: Line[] }

const NOTA = 'Vista previa ilustrativa: los números cambian en cada corrida.'

export const demos: Record<string, Demo> = {
  clonar: {
    titulo: 'Terminal · instalar',
    prompt: '$',
    nota: 'Vista previa de lo que verás al instalar.',
    lineas: [
      { t: 'cmd', x: 'git clone https://github.com/cassliiii/codeguard.git' },
      { t: 'dim', x: "Cloning into 'codeguard'..." },
      { t: 'cmd', x: 'cd codeguard' },
      { t: 'cmd', x: 'npm install' },
      { t: 'dim', x: 'instala eslint y eslint-plugin-security' },
      { t: 'ok', x: 'listo: dependencias instaladas' },
    ],
  },
  pruebas: {
    titulo: 'Terminal · pruebas unitarias',
    prompt: '$',
    nota: 'Debes ver 8 pruebas pasando y 0 fallando.',
    lineas: [
      { t: 'cmd', x: 'npm test' },
      { t: 'out', x: '# tests 8' },
      { t: 'ok', x: '# pass 8' },
      { t: 'out', x: '# fail 0' },
    ],
  },
  analizar: {
    titulo: 'PowerShell · generar reportes',
    prompt: 'PS>',
    nota: 'Vista previa de la salida del script.',
    lineas: [
      { t: 'cmd', x: '.\\scripts\\analizar.ps1' },
      { t: 'out', x: '1/3 ESLint' },
      { t: 'out', x: '2/3 npm audit' },
      { t: 'out', x: '3/3 Semgrep' },
      { t: 'ok', x: 'Listo: revisa la carpeta reportes/' },
      { t: 'cmd', x: 'ls reportes' },
      { t: 'dim', x: 'eslint.json   npm-audit.json   semgrep.json' },
    ],
  },
  ruta1: {
    titulo: 'Terminal · ruta 1 (sin IA)',
    prompt: '$',
    nota: NOTA,
    lineas: [
      { t: 'cmd', x: 'npm run lint' },
      { t: 'head', x: 'casos-prueba/pagos.js' },
      { t: 'warn', x: '  51:3  warning  Found child_process.exec() with non Literal first argument  security/detect-child-process' },
      { t: 'dim', x: 'Cada alerta es una pista: se confirma o se descarta con motivo.' },
    ],
  },
  rapido: {
    titulo: 'Chat de Copilot · agente codeguard · modo rápido',
    prompt: '›',
    nota: NOTA,
    lineas: [
      { t: 'cmd', x: 'revisa casos-prueba/pagos.js' },
      { t: 'dim', x: 'Leyendo reportes/ y knowledge/ ...', d: 350 },
      { t: 'out', x: 'Delegando en procedencia-ia, errores y malas-practicas' },
      { t: 'out', x: 'Validando IDs contra knowledge/ y quitando duplicados' },
      { t: 'err', x: 'Semáforo: ROJO' },
      { t: 'out', x: 'Errores: 16   Malas prácticas: 8   Procedencia IA: 54 % (posible)' },
      { t: 'ok', x: 'Informe guardado en informes/informe-pagos-AAAA-MM-DD.md' },
    ],
  },
  verificado: {
    titulo: 'Chat de Copilot · agente codeguard · modo verificado',
    prompt: '›',
    nota: NOTA,
    lineas: [
      { t: 'cmd', x: 'revisa casos-prueba/pagos.js modo verificado' },
      { t: 'out', x: 'Pasada 1 de 3 ... lista' },
      { t: 'out', x: 'Pasada 2 de 3 ... lista' },
      { t: 'out', x: 'Pasada 3 de 3 ... lista' },
      { t: 'dim', x: 'Emparejando por archivo, línea (±2) y categoría' },
      { t: 'ok', x: '3 de 3: conservan su confianza' },
      { t: 'warn', x: '2 de 3: bajan un nivel de confianza' },
      { t: 'err', x: '1 de 3: pasan a "No confirmados"' },
      { t: 'out', x: 'Procedencia IA: mediana 54 % (mín. 48 %, máx. 61 %)' },
    ],
  },
  informe: {
    titulo: 'informes/informe-pagos.md · fragmento',
    prompt: '',
    nota: 'Fragmento de un informe real de CodeGuard.',
    lineas: [
      { t: 'head', x: '## Resumen' },
      { t: 'err', x: 'Semáforo: ROJO (errores críticos y altos con confianza)' },
      { t: 'out', x: 'Procedencia IA: 54 %, posible, confianza alta' },
      { t: 'out', x: 'Errores: 16 (2 críticas, 7 altas, 6 medias, 1 baja)' },
      { t: 'out', x: 'Malas prácticas: 8 (3 medias, 5 bajas)' },
      { t: 'out', x: 'Semgrep: 1 alerta recibida, 1 confirmada, 0 descartadas' },
      { t: 'head', x: '## 2. Errores' },
      { t: 'dim', x: '| ID     | Severidad | Clasificación   | Archivo:línea |' },
      { t: 'out', x: '| ERR-01 | Crítica   | A05:2025 CWE-89 | pagos.js:23   |' },
      { t: 'out', x: '| ERR-03 | Crítica   | A05:2025 CWE-78 | pagos.js:51   |' },
      { t: 'out', x: '| ERR-13 | Alta      | A07:2025 CWE-798 | pagos.js:13   |' },
    ],
  },
}
