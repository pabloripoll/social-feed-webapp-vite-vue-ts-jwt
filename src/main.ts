import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './plugins/axios'
import { useAuthStore } from './stores/auth'

// Import Bootstrap and Font Awesome
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './style.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// Initialize auth before mounting
const authStore = useAuthStore()
authStore.initializeAuth()

// Optional: Fetch user data if token exists
if (authStore.isAuthenticated) {
  authStore.fetchUser().catch(() => {
    // Handle error silently or show notification
  })
}

app.mount('#app')