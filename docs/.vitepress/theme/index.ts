import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { defineAsyncComponent, h } from 'vue'
import './style.css'
import SiteLogo from './components/SiteLogo.vue'
import ServiceStatusBadge from './components/ServiceStatusBadge.vue'
import FreeQuotaBar from './components/FreeQuotaBar.vue'
import MobileBottomBar from './components/MobileBottomBar.vue'
import HomeHero from './components/HomeHero.vue'

const HomeDashboard = defineAsyncComponent(() => import('./components/HomeDashboard.vue'))
const ServiceFilterTool = defineAsyncComponent(() => import('./components/tools/ServiceFilterTool.vue'))
const TrafficCalculatorTool = defineAsyncComponent(() => import('./components/tools/TrafficCalculatorTool.vue'))
const CostCalculatorTool = defineAsyncComponent(() => import('./components/tools/CostCalculatorTool.vue'))
const RiskChecklistTool = defineAsyncComponent(() => import('./components/tools/RiskChecklistTool.vue'))
const TrialTimelineTool = defineAsyncComponent(() => import('./components/tools/TrialTimelineTool.vue'))
const ClientCompatTool = defineAsyncComponent(() => import('./components/tools/ClientCompatTool.vue'))
const ServiceHistoryTool = defineAsyncComponent(() => import('./components/tools/ServiceHistoryTool.vue'))
const FreeVsPaidTool = defineAsyncComponent(() => import('./components/tools/FreeVsPaidTool.vue'))

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(MobileBottomBar),
    })
  },
  enhanceApp({ app }) {
    app.component('SiteLogo', SiteLogo)
    app.component('ServiceStatusBadge', ServiceStatusBadge)
    app.component('FreeQuotaBar', FreeQuotaBar)
    app.component('MobileBottomBar', MobileBottomBar)
    app.component('HomeHero', HomeHero)
    app.component('HomeDashboard', HomeDashboard)
    app.component('ServiceFilterTool', ServiceFilterTool)
    app.component('TrafficCalculatorTool', TrafficCalculatorTool)
    app.component('CostCalculatorTool', CostCalculatorTool)
    app.component('RiskChecklistTool', RiskChecklistTool)
    app.component('TrialTimelineTool', TrialTimelineTool)
    app.component('ClientCompatTool', ClientCompatTool)
    app.component('ServiceHistoryTool', ServiceHistoryTool)
    app.component('FreeVsPaidTool', FreeVsPaidTool)
  },
} satisfies Theme
