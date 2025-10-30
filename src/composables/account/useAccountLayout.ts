import { ref, onMounted, watch, type Ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from './../../stores/auth'

interface UseAccountLayoutReturn {
  theme: Ref<'light' | 'dark'>
  avatarUrl: Ref<string>
  authStore: ReturnType<typeof useAuthStore>
  toggleTheme: () => void
  isActiveRoute: (path: string) => boolean
  handleLogout: () => Promise<void>
}

export function useAccountLayout(): UseAccountLayoutReturn {
  const router = useRouter()
  const route = useRoute()
  const authStore = useAuthStore()

  const theme = ref<'light' | 'dark'>('dark')
  const avatarUrl = ref('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/icons/person-circle.svg')

  // Initialize theme on mount
  onMounted(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
    if (savedTheme) {
      theme.value = savedTheme
    }
    document.documentElement.setAttribute('data-bs-theme', theme.value)
  })

  // Watch theme changes and persist
  watch(theme, (newTheme) => {
    document.documentElement.setAttribute('data-bs-theme', newTheme)
    localStorage.setItem('theme', newTheme)
  })

  /**
   * Toggle between light and dark theme
   */
  function toggleTheme(): void {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  /**
   * Check if the given route path is currently active
   * @param path - The route path to check
   * @returns true if the route is active
   */
  function isActiveRoute(path: string): boolean {
    if (path === '/account') {
      // Exact match for dashboard
      return route.path === '/account'
    }
    // Prefix match for other routes
    return route.path.startsWith(path)
  }

  /**
   * Handle user logout
   * Clears authentication and redirects to sign-in page
   */
  async function handleLogout(): Promise<void> {
    try {
      await authStore.logout()
      router.push({ name: 'SignIn' })
    } catch (error) {
      console.error('Logout failed:', error)
      // Force redirect even if logout fails
      router.push({ name: 'SignIn' })
    }
  }

  return {
    theme,
    avatarUrl,
    authStore,
    toggleTheme,
    isActiveRoute,
    handleLogout
  }
}