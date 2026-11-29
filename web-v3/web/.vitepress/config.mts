import { defineConfig } from 'vitepress'

// ===== EDITA ESTOS VALORES =====
const REPO_USUARIO = 'cassliiii'
const REPO_NOMBRE = 'codeguard' // también define la dirección: https://USUARIO.github.io/NOMBRE/
const CREDITOS = {
  autor: 'TU_NOMBRE_COMPLETO',
  curso: 'NOMBRE_DEL_CURSO',
  ciclo: 'CICLO (por ejemplo 2026-2)',
  profesor: 'NOMBRE_DEL_PROFESOR',
  universidad: 'Universidad Nacional de Ingeniería (UNI)',
  facultad: 'Facultad de Ingeniería Industrial y de Sistemas (FIIS)',
  anio: '2026',
}
// ================================

export default defineConfig({
  lang: 'es-PE',
  title: 'CodeGuard',
  description:
    'Auditoría de código JavaScript y Node.js con evidencia: procedencia IA, errores y malas prácticas.',
  base: `/${REPO_NOMBRE}/`,
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `/${REPO_NOMBRE}/logo.svg` }],
    // Tema claro por defecto; el visitante puede cambiarlo y se recuerda su elección
    ['script', {}, "try{if(!localStorage.getItem('vitepress-theme-appearance'))localStorage.setItem('vitepress-theme-appearance','light')}catch(e){}"],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'CodeGuard',
    credits: CREDITOS,
    nav: [
      { text: 'Guía', link: '/guia/que-es', activeMatch: '/guia/' },
      { text: 'Criterios técnicos', link: '/criterios/procedencia-ia', activeMatch: '/criterios/' },
      { text: 'Validación', link: '/validacion' },
      { text: 'Créditos', link: '/creditos' },
      { text: 'Repositorio', link: `https://github.com/${REPO_USUARIO}/${REPO_NOMBRE}` },
    ],
    sidebar: [
      {
        text: 'Introducción',
        items: [
          { text: 'Qué es CodeGuard', link: '/guia/que-es' },
          { text: 'Cómo funciona', link: '/guia/como-funciona' },
          { text: 'Según tu licencia', link: '/guia/modos-de-uso' },
          { text: 'Modo rápido y verificado', link: '/guia/rapido-y-verificado' },
        ],
      },
      {
        text: 'Guía de usuario',
        items: [
          { text: 'Inicio rápido', link: '/guia/inicio-rapido' },
          { text: 'Instalación', link: '/guia/instalacion' },
          { text: 'Cómo ejecutarlo', link: '/guia/uso' },
          { text: 'Leer el informe', link: '/guia/informe' },
        ],
      },
      {
        text: 'Criterios técnicos',
        items: [
          { text: 'Procedencia IA', link: '/criterios/procedencia-ia' },
          { text: 'Errores y vulnerabilidades', link: '/criterios/errores' },
          { text: 'Malas prácticas', link: '/criterios/malas-practicas' },
          { text: 'Fuentes y límites', link: '/criterios/fuentes' },
        ],
      },
      {
        text: 'Mantenimiento',
        items: [
          { text: 'Personalización', link: '/personalizacion' },
          { text: 'Validación', link: '/validacion' },
          { text: 'Seguridad y privacidad', link: '/seguridad' },
        ],
      },
      {
        text: 'Proyecto',
        items: [
          { text: 'Hoja de ruta', link: '/hoja-de-ruta' },
          { text: 'Créditos', link: '/creditos' },
        ],
      },
    ],
    socialLinks: [{ icon: 'github', link: `https://github.com/${REPO_USUARIO}/${REPO_NOMBRE}` }],
    footer: {
      message: `Proyecto académico · ${CREDITOS.universidad}`,
      copyright: `© ${CREDITOS.anio} ${CREDITOS.autor} · ${CREDITOS.curso}`,
    },
    outline: { label: 'En esta página', level: [2, 3] },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    returnToTopLabel: 'Volver arriba',
    sidebarMenuLabel: 'Menú',
    darkModeSwitchLabel: 'Tema',
    lightModeSwitchTitle: 'Cambiar a tema claro',
    darkModeSwitchTitle: 'Cambiar a tema oscuro',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
          modal: {
            displayDetails: 'Mostrar detalles',
            resetButtonTitle: 'Limpiar',
            backButtonTitle: 'Cerrar búsqueda',
            noResultsText: 'Sin resultados para',
            footer: { selectText: 'seleccionar', navigateText: 'navegar', closeText: 'cerrar' },
          },
        },
      },
    },
  },
})
