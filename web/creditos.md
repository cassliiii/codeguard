# Créditos

<script setup>
import { useData } from 'vitepress'
const { theme } = useData()
const c = theme.value.credits
</script>

<div class="credit-card">
  <dl>
    <dt>Proyecto</dt>
    <dd>CodeGuard: auditoría de código JavaScript y Node.js con evidencia</dd>
    <dt>Autora</dt>
    <dd>{{ c.autor }}</dd>
    <dt>Curso</dt>
    <dd>{{ c.curso }} · {{ c.ciclo }}</dd>
    <dt>Profesor</dt>
    <dd>{{ c.profesor }}</dd>
    <dt>Institución</dt>
    <dd>{{ c.universidad }}<br />{{ c.facultad }}</dd>
    <dt>Año</dt>
    <dd>{{ c.anio }}</dd>
  </dl>
</div>

## Qué entrega este laboratorio

Una solución práctica que identifica si el código fuente de un programa fue generado con IA, qué errores contiene y qué malas prácticas presenta. Se entrega como agentes de GitHub Copilot en Markdown, con una base de conocimiento versionada y fundamentada en fuentes oficiales, casos de prueba y esta documentación.

## Agradecimientos

A las comunidades que mantienen las fuentes en las que se apoya el proyecto: OWASP, MITRE (CWE), Node.js, Express, ESLint, Biome, Semgrep y nodebestpractices, y a los autores de los estudios citados en [Fuentes y límites](/criterios/fuentes).

## Licencia

Define aquí la licencia del repositorio (por ejemplo MIT) y añade el archivo `LICENSE` en la raíz.
