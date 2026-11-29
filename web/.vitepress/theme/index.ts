import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import ModesSection from './ModesSection.vue'
import FlowDiagram from './FlowDiagram.vue'
import TerminalDemo from './TerminalDemo.vue'
import HomeExtras from './HomeExtras.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'home-hero-after': () => h(HomeExtras),
    }),
  enhanceApp({ app }) {
    app.component('ModesSection', ModesSection)
    app.component('FlowDiagram', FlowDiagram)
    app.component('TerminalDemo', TerminalDemo)
  },
}
