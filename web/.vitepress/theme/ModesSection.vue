<script setup lang="ts">
import { withBase } from 'vitepress'

const rutas = [
  {
    n: '1',
    clase: 'r1',
    titulo: 'Sin licencia de IA',
    lema: 'Evidencia objetiva y gratuita',
    requiere: 'Node.js y Git',
    obtienes: 'Reportes de ESLint, Semgrep y npm audit con los umbrales del catálogo',
    limite: 'No estima procedencia IA',
    cmd: '.\\scripts\\analizar.ps1',
    link: '/guia/modos-de-uso#ruta-1-sin-licencia-de-ia',
  },
  {
    n: '2',
    clase: 'r2',
    titulo: 'Con cualquier asistente de IA',
    lema: 'Sin Copilot, con el chat que ya tienes',
    requiere: 'Un chat de IA que acepte archivos',
    obtienes: 'Los tres análisis completos con un único prompt',
    limite: 'Sin subagentes ni guardado automático',
    cmd: 'Pega docs/PROMPT.md',
    link: '/guia/modos-de-uso#ruta-2-cualquier-asistente-de-ia',
  },
  {
    n: '3',
    clase: 'r3',
    titulo: 'Con licencia de Copilot',
    lema: 'La versión completa',
    requiere: 'Copilot con agentes personalizados, en VS Code',
    obtienes: 'Orquestador, tres agentes, historial por MCP e informe guardado',
    limite: 'Cada persona inicia sesión del MCP',
    cmd: 'revisa src/pagos.js',
    link: '/guia/modos-de-uso#ruta-3-agentes-de-copilot-en-vs-code',
  },
]
</script>

<template>
  <section class="rutas">
    <h2 class="rutas-titulo">Elige cómo usarlo</h2>
    <p class="rutas-sub">Las reglas son las mismas en las tres rutas. Cambia la herramienta que las ejecuta.</p>

    <div class="rutas-grid">
      <a v-for="r in rutas" :key="r.n" :class="['ruta', r.clase]" :href="withBase(r.link)">
        <span class="ruta-num">Ruta {{ r.n }}</span>
        <h3>{{ r.titulo }}</h3>
        <p class="ruta-lema">{{ r.lema }}</p>
        <dl>
          <dt>Requiere</dt>
          <dd>{{ r.requiere }}</dd>
          <dt>Obtienes</dt>
          <dd>{{ r.obtienes }}</dd>
          <dt>Límite</dt>
          <dd>{{ r.limite }}</dd>
        </dl>
        <code class="ruta-cmd">{{ r.cmd }}</code>
      </a>
    </div>

    <p class="rutas-sub rutas-sub2">
      Y dos modos de ejecución, para las rutas 2 y 3:
    </p>
    <div class="modos-grid">
      <a class="modo" :href="withBase('/guia/rapido-y-verificado#modo-rapido')">
        <span class="modo-tag">Por defecto</span>
        <h3>Modo rápido</h3>
        <p>Una pasada por agente. Para el día a día y los pull requests.</p>
      </a>
      <a class="modo" :href="withBase('/guia/rapido-y-verificado#modo-verificado')">
        <span class="modo-tag">A petición</span>
        <h3>Modo verificado</h3>
        <p>Tres pasadas independientes. Mide la estabilidad y deja fuera lo que no se confirma.</p>
      </a>
    </div>
  </section>
</template>
