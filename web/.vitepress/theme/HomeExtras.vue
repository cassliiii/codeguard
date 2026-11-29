<script setup lang="ts">
import { withBase } from 'vitepress'
import ModesSection from './ModesSection.vue'
import FlowDiagram from './FlowDiagram.vue'
import TerminalDemo from './TerminalDemo.vue'
</script>

<template>
  <ModesSection />
  <section class="home-bloque">
    <h2>Cómo funciona</h2>
    <p class="home-sub">Cinco pasos desde el código hasta el informe. Pasa el cursor o haz clic en cada uno.</p>
    <FlowDiagram />
    <a class="arq" :href="withBase('/guia/como-funciona')">
      <img :src="withBase('/arquitectura.svg')" alt="Arquitectura de CodeGuard" loading="lazy" />
      <span>Ver la arquitectura completa</span>
    </a>
  </section>
  <section class="home-bloque">
    <h2>Así se ve en acción</h2>
    <p class="home-sub">Una vista previa de lo que verás al ejecutarlo y del informe que obtienes.</p>
    <div class="demos">
      <TerminalDemo name="rapido" />
      <TerminalDemo name="informe" />
    </div>
  </section>
</template>

<style scoped>
.home-bloque { max-width: 1152px; margin: 0 auto; padding: 24px 24px 8px; }
.home-bloque h2 { margin: 0; border: 0; padding: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.02em; }
.home-sub { margin: 6px 0 12px; color: var(--vp-c-text-2); }
.arq { display: block; margin-top: 22px; text-decoration: none; text-align: center; }
.arq img { width: 100%; border-radius: 14px; border: 1px solid var(--vp-c-divider); }
.arq span { display: inline-block; margin-top: 8px; font-size: 14px; color: var(--vp-c-brand-1); }
.demos { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: start; }
@media (max-width: 960px) { .demos { grid-template-columns: 1fr; } }
</style>
