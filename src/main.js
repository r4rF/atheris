import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

import '@mdi/font/css/materialdesignicons.css'

// 👇 tu configuración personalizada de Vuetify
const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#3B82F6',
          primaryDark: '#1E40AF',
          secondary: '#FACC15',
          success: '#22C55E',
          error: '#EF4444',
          warning: '#F59E0B',
          gray900: '#111827',
          gray700: '#374151',
          gray500: '#6B7280',
          gray300: '#D1D5DB',
          gray100: '#F3F4F6',
          white: '#FFFFFF'
        }
      }
    }
  }
})

// 👇 app normal
const app = createApp(App)

app.use(router)      // <--------- ESTO ES LO IMPORTANTE
app.use(vuetify)
app.use(createPinia())

app.mount('#app')
