---
layout: home
title: CodeGuard
hero:
  name: CodeGuard
  text: Auditoría de código con evidencia
  tagline: Detecta procedencia IA, errores y malas prácticas en proyectos JavaScript y Node.js. Reglas versionadas, fuentes citadas y un informe que cualquier equipo puede reproducir.
  image:
    src: /logo.svg
    alt: Logo de CodeGuard
  actions:
    - theme: brand
      text: Empezar en 5 minutos
      link: /guia/inicio-rapido
    - theme: alt
      text: Ver repositorio
      link: https://github.com/cassliiii/codeguard
      target: _blank
      rel: noopener
    - theme: alt
      text: Según tu licencia
      link: /guia/modos-de-uso
features:
  - icon: 🧬
    title: Procedencia IA
    details: Estima la probabilidad de que un código haya sido generado con IA. Prioriza hechos verificables, como paquetes que no existen en npm, y nunca emite un veredicto.
    link: /criterios/procedencia-ia
    linkText: Ver criterios
  - icon: 🛡️
    title: Errores y vulnerabilidades
    details: Un catálogo basado en OWASP Top 10:2025, CWE y la guía oficial de seguridad de Node.js, con severidad y confianza explícitas.
    link: /criterios/errores
    linkText: Ver catálogo
  - icon: 🧹
    title: Malas prácticas
    details: Umbrales medidos, no opiniones. Complejidad, estructura, manejo de errores y dependencias, con la fuente de cada regla.
    link: /criterios/malas-practicas
    linkText: Ver prácticas
  - icon: 📚
    title: Una sola fuente de reglas
    details: Los agentes no contienen reglas. Todo vive en la carpeta knowledge, versionado y editable por cada equipo.
    link: /personalizacion
    linkText: Personalizar
  - icon: 🔁
    title: Modo rápido y verificado
    details: Una pasada para el día a día o tres pasadas independientes para medir la estabilidad del resultado y dejar fuera lo que no se confirma.
    link: /guia/rapido-y-verificado
    linkText: Ver los modos
  - icon: 🔓
    title: Con o sin licencia
    details: Funciona con agentes de Copilot, con cualquier chat de IA o solo con herramientas gratuitas como ESLint, Semgrep y npm audit.
    link: /guia/modos-de-uso
    linkText: Elegir ruta
---

<div style="max-width:1152px;margin:48px auto 0;padding:0 24px">

## Semáforo del informe

| Resultado | Cuándo se da |
| --- | --- |
| <span class="badge rojo">ROJO</span> | Hay un error Crítico o Alto con confianza Media o Alta |
| <span class="badge ambar">ÁMBAR</span> | Hay errores Medios con confianza Media o Alta, o 3 o más malas prácticas Medias |
| <span class="badge verde">VERDE</span> | Ninguna de las anteriores. La confianza Baja se muestra como observación y no cambia el semáforo |

<script setup>
import { useData } from 'vitepress'
const { theme } = useData()
</script>

<p style="margin-top:32px;color:var(--vp-c-text-2);font-size:14px">
Proyecto académico de {{ theme.credits.autor }} · {{ theme.credits.curso }} · {{ theme.credits.universidad }}
</p>

</div>
