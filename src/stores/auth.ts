import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

// Export interfaces so they can be used elsewhere
export interface User {
  id: number
  email: string
  nickname?: string
  name?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  user?: User
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('jwt_token') || null)
  const user = ref<User | null>(null)

  const isAuthenticated = computed(() => !!token.value)
  const apiUrl = import.meta.env.VITE_API_URL

  function initializeAuth(): void {
    const storedToken = localStorage.getItem('jwt_token')
    if (storedToken) {
      token.value = storedToken
      // Optionally fetch user data here
      fetchUser().catch(() => {
        // If fetch fails, logout
        logout()
      })
    }
  }

  async function login(credentials: LoginCredentials): Promise<void> {
    try {
      const response = await axios.post<LoginResponse>(
        `${apiUrl}/api/v1/auth/login`,
        credentials
      )

      if (response.data.token) {
        token.value = response.data.token
        localStorage.setItem('jwt_token', response.data.token)

        if (response.data.user) {
          user.value = response.data.user
        }

        // Set axios default header
        axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`
      }
    } catch (error) {
      console.error('Login failed in store:', error)
      throw error
    }
  }

  async function logout(): Promise<void> {
    token.value = null
    user.value = null
    localStorage.removeItem('jwt_token')
    delete axios.defaults.headers.common['Authorization']
  }

  async function fetchUser(): Promise<void> {
    if (!token.value) return

    try {
      const response = await axios.get<User>(`${apiUrl}/api/v1/auth/whoami`)
      user.value = response.data
    } catch (error) {
      console.error('Failed to fetch user:', error)
      // If token is invalid, logout
      await logout()
      throw error
    }
  }

  return {
    token,
    user,
    isAuthenticated,
    initializeAuth,
    login,
    logout,
    fetchUser
  }
})