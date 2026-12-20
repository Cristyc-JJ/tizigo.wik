import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import './style.css'
import HomeWiki from './components/HomeWiki.vue'
import RankingTable from './components/RankingTable.vue'
import ProviderCard from './components/ProviderCard.vue'
import ClientGrid from './components/ClientGrid.vue'
import AiToolGrid from './components/AiToolGrid.vue'
import ToolCalculators from './components/ToolCalculators.vue'
import WikiFaq from './components/WikiFaq.vue'
import WikiCallout from './components/WikiCallout.vue'
import PagefindSearch from './components/PagefindSearch.vue'
import EdgeNovaPromoBar from './components/EdgeNovaPromoBar.vue'

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-before': () => h(PagefindSearch),
      'doc-after': () => h(EdgeNovaPromoBar)
    })
  },
  enhanceApp({ app }) {
    app.component('HomeWiki', HomeWiki)
    app.component('RankingTable', RankingTable)
    app.component('ProviderCard', ProviderCard)
    app.component('ClientGrid', ClientGrid)
    app.component('AiToolGrid', AiToolGrid)
    app.component('ToolCalculators', ToolCalculators)
    app.component('WikiFaq', WikiFaq)
    app.component('WikiCallout', WikiCallout)
    app.component('PagefindSearch', PagefindSearch)
    app.component('EdgeNovaPromoBar', EdgeNovaPromoBar)
  }
} satisfies Theme
