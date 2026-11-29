<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const pasos = [
  { n: '1', ico: '📥', t: 'Captura', d: 'Recibe el alcance: archivo, carpeta, pull request o commit. Para PR y commits lee el historial con el MCP de GitHub.' },
  { n: '2', ico: '🔬', t: 'Evidencia', d: 'Semgrep, ESLint y npm audit entregan hechos objetivos antes de cualquier juicio.' },
  { n: '3', ico: '🧠', t: 'Agentes', d: 'Procedencia IA, errores y malas prácticas. Cada agente lee solo su archivo de knowledge/.' },
  { n: '4', ico: '✅', t: 'Verificación', d: 'Valida los IDs, quita duplicados y calcula el semáforo. En modo verificado repite el análisis tres veces.' },
  { n: '5', ico: '📄', t: 'Informe', d: 'Un único Markdown en informes/ con semáforo, hallazgos con evidencia y acciones priorizadas.' },
]
const activo = ref(0)
let timer: ReturnType<typeof setInterval> | null = null
const iniciar = () => {
  detener()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => (activo.value = (activo.value + 1) % pasos.length), 2800)
}
const detener = () => timer && clearInterval(timer)
const elegir = (i: number) => { activo.value = i; iniciar() }
onMounted(iniciar)
onBeforeUnmount(detener)
</script>

<template>
  <div class="flow">
    <ol class="flow-pasos">
      <li v-for="(p, i) in pasos" :key="p.n" :class="{ on: i === activo, pasado: i < activo }">
        <button type="button" @click="elegir(i)" @mouseenter="activo = i">
          <span class="ico">{{ p.ico }}</span>
          <span class="num">Paso {{ p.n }}</span>
          <strong>{{ p.t }}</strong>
        </button>
      </li>
    </ol>
    <div class="flow-barra"><span :style="{ width: ((activo + 1) / pasos.length) * 100 + '%' }" /></div>
    <p class="flow-detalle" :key="activo"><strong>{{ pasos[activo].t }}.</strong> {{ pasos[activo].d }}</p>
  </div>
</template>

<style scoped>
.flow { margin: 20px 0; }
.flow-pasos { list-style: none; display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 0; padding: 0; }
.flow-pasos li { margin: 0; position: relative; }
.flow-pasos li:not(:last-child)::after {
  content: '→'; position: absolute; right: -10px; top: 38%; transform: translateX(50%);
  color: var(--vp-c-text-3); font-size: 16px; z-index: 1;
}
.flow-pasos button {
  width: 100%; display: flex; flex-direction: column; align-items: center; gap: 2px;
  padding: 14px 6px; border: 1px solid var(--vp-c-divider); border-radius: 12px;
  background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); cursor: pointer;
  transition: transform .2s, border-color .2s, box-shadow .2s;
}
.ico { font-size: 22px; }
.num { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--vp-c-text-3); }
.flow-pasos strong { font-size: 15px; }
.on button { border-color: #06b6d4; transform: translateY(-3px); box-shadow: 0 10px 24px -14px #06b6d4; background: var(--vp-c-brand-soft); }
.pasado button { border-color: #6366f166; }
.flow-barra { height: 4px; margin: 14px 0 12px; border-radius: 4px; background: var(--vp-c-divider); overflow: hidden; }
.flow-barra span { display: block; height: 100%; border-radius: 4px; background: linear-gradient(90deg, #06b6d4, #6366f1); transition: width .5s ease; }
.flow-detalle { margin: 0; min-height: 3.2em; color: var(--vp-c-text-2); animation: aparece .4s ease; }
@keyframes aparece { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@media (max-width: 720px) {
  .flow-pasos { grid-template-columns: 1fr 1fr; }
  .flow-pasos li::after { display: none; }
}
</style>
