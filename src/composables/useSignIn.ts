import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore, type LoginCredentials } from './../stores/auth'
import axios, { type AxiosError } from 'axios'

interface ErrorResponse {
  message?: string
}

interface LoginResponse {
  token: string
  user?: {
    id: number
    email: string
    nickname?: string
  }
}

export function useSignIn() {
  const router = useRouter()
  const route = useRoute()
  const authStore = useAuthStore()

  const apiUrl = import.meta.env.VITE_API_URL

  // Form fields
  const email = ref('')
  const password = ref('')
  const showPassword = ref(false)

  // State
  const message = ref('')
  const loading = ref(false)

  // Pre-fill email if coming from registration
  if (route.query.email) {
    email.value = route.query.email as string
  }

  function togglePasswordVisibility(): void {
    showPassword.value = !showPassword.value
  }

  async function handleSubmit(): Promise<void> {
    // Reset message
    message.value = ''

    // Basic validation
    if (!email.value || !password.value) {
      message.value = 'Please enter both email and password'
      return
    }

    if (!email.value.includes('@')) {
      message.value = 'Please enter a valid email address'
      return
    }

    loading.value = true

    try {
      const credentials: LoginCredentials = {
        email: email.value,
        password: password.value
      }

      // Login using auth store
      await authStore.login(credentials)

      // Clear form
      email.value = ''
      password.value = ''

      // Redirect to intended page or account dashboard
      const redirect = (route.query.redirect as string) || '/account'
      router.push(redirect)
    } catch (err) {
      const axiosError = err as AxiosError<ErrorResponse>

      console.error('Login error:', axiosError)

      if (axiosError.response?.status === 401) {
        message.value = 'Invalid email or password'
      } else if (axiosError.response?.status === 404) {
        message.value = 'User not found. Please sign up.'
      } else if (axiosError.response?.status === 400) {
        message.value = axiosError.response.data?.message || 'Invalid login data'
      } else if (axiosError.code === 'ERR_NETWORK') {
        message.value = 'Network error. Please check your connection.'
      } else {
        message.value = axiosError.response?.data?.message || 'Login failed. Please try again.'
      }
    } finally {
      loading.value = false
    }
  }

  return {
    email,
    password,
    showPassword,
    message,
    loading,
    togglePasswordVisibility,
    handleSubmit
  }
}