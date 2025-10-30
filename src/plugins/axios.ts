import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from './../stores/auth'
import router from './../router'

// Set base URL for your API
axios.defaults.baseURL = import.meta.env.VITE_API_URL

// Request interceptor
axios.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const authStore = useAuthStore()
    if (authStore.token && config.headers) {
      config.headers.Authorization = `Bearer ${authStore.token}`
    }
    return config
  },
  (error: AxiosError) => {
    return Promise.reject(error)
  }
)

// Response interceptor
axios.interceptors.response.use(
  (response) => {
    return response
  },
  async (error: AxiosError) => {
    const authStore = useAuthStore()

    // Handle 401 Unauthorized errors
    if (error.response && error.response.status === 401) {
      await authStore.logout()
      router.push({ name: 'Login' })
    }

    return Promise.reject(error)
  }
)

export default axios