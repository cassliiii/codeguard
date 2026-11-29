<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { demos, type Line } from './demos'

const props = defineProps<{ name: string }>()
const demo = computed(() => demos[props.name])
const out = ref<Line[]>(demo.value.lineas.slice()) // visible completo si no hay JS
const root = ref<HTMLElement | null>(null)
const corriendo = ref(false)
let token = 0
let visible = false
let io: IntersectionObserver | null = null

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function play() {
  const my = ++token
  corriendo.value = true
  out.value = []
  for (const l of demo.value.lineas) {
    if (my !== token) return
    if (l.t === 'cmd') {
      const linea: Line = { t: 'cmd', x: '' }
      out.value.push(linea)
      for (const ch of l.x) {
        if (my !== token) return
        linea.x += ch
        await wait(22)
      }
      await wait(260)
    } else {
      await wait(l.d ?? 170)
      if (my !== token) return
      out.value.push(l)
    }
  }
  corriendo.value = false
  await wait(6000)
  if (my === token && visible) play()
}

function saltar() {
  token++
  corriendo.value = false
  out.value = demo.value.lineas.slice()
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  io = new IntersectionObserver(
    (es) => {
      visible = es[0].isIntersecting
      if (visible && !corriendo.value) play()
    },
    { threshold: 0.35 },
  )
  if (root.value) io.observe(root.value)
})
onBeforeUnmount(() => {
  token++
  io?.disconnect()
})
const alto = computed(() => `${demo.value.lineas.length * 1.65 + 1.6}em`)
</script>

<template>
  <figure ref="root" class="term">
    <div class="term-bar">
      <span class="dots"><i /><i /><i /></span>
      <span class="term-title">{{ demo.titulo }}</span>
      <button class="term-btn" type="button" @click="play">Repetir</button>
    </div>
    <div class="term-body" :style="{ minHeight: alto }">
      <div v-for="(l, i) in out" :key="i" :class="['ln', l.t]">
        <span v-if="l.t === 'cmd' && demo.prompt" class="pr">{{ demo.prompt }}</span>
        <span class="tx">{{ l.x }}</span>
        <span v-if="l.t === 'cmd' && i === out.length - 1 && corriendo" class="cur" />
      </div>
    </div>
    <figcaption class="term-nota">{{ demo.nota }}</figcaption>
  </figure>
</template>

<style scoped>
.term {
  margin: 20px 0;
  border: 1px solid #1f2a44;
  border-radius: 12px;
  overflow: hidden;
  background: #0b1220;
  box-shadow: 0 12px 32px -18px rgba(8, 20, 50, 0.6);
}
.term-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 14px;
  background: #111a2e;
  border-bottom: 1px solid #1f2a44;
}
.dots { display: inline-flex; gap: 6px; }
.dots i { width: 11px; height: 11px; border-radius: 50%; background: #334155; }
.dots i:nth-child(1) { background: #ef4444; }
.dots i:nth-child(2) { background: #f59e0b; }
.dots i:nth-child(3) { background: #22c55e; }
.term-title { flex: 1; font-size: 12px; color: #94a3b8; font-family: var(--vp-font-family-mono); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.term-btn {
  font-size: 12px; padding: 2px 10px; border-radius: 999px;
  color: #22d3ee; border: 1px solid #1f3a55; background: transparent; cursor: pointer;
}
.term-btn:hover { background: rgba(34, 211, 238, 0.12); }
.term-body {
  padding: 14px 16px;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 1.65;
  color: #e2e8f0;
  overflow-x: auto;
}
.ln { white-space: pre; }
.pr { color: #22d3ee; margin-right: 8px; user-select: none; }
.cmd .tx { color: #f8fafc; font-weight: 600; }
.out .tx { color: #cbd5e1; }
.dim .tx { color: #64748b; }
.ok .tx { color: #4ade80; }
.warn .tx { color: #fbbf24; }
.err .tx { color: #f87171; font-weight: 700; }
.head .tx { color: #818cf8; font-weight: 700; }
.cur { display: inline-block; width: 8px; height: 1.05em; margin-left: 2px; vertical-align: text-bottom; background: #22d3ee; animation: parpadeo 1s steps(1) infinite; }
@keyframes parpadeo { 50% { opacity: 0; } }
.term-nota { padding: 7px 16px 10px; font-size: 12px; color: #64748b; border-top: 1px solid #16213a; }
</style>
