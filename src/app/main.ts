import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { i18n } from '@/shared/config/i18n'

import App from './App.vue'
import router from './providers/router.ts'
import ui from '@nuxt/ui/vue-plugin'

import './styles/index.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(ui)
app.use(i18n)

app.mount('#app')
