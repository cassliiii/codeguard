import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import ModesSection from './ModesSection.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'home-hero-after': () => h(ModesSection),
    }),
  enhanceApp({ app }) {
    app.component('ModesSection', ModesSection)
  },
}
