import { ref, onMounted, watch, type Ref } from 'vue'
import { useAuthStore } from './../stores/auth'

export interface Post {
  id: number
  title: string
  summary: string
  author: string
  date: string
}

interface UseHomeReturn {
  posts: Ref<Post[]>
  authStore: ReturnType<typeof useAuthStore>
  theme: Ref<'light' | 'dark'>
  toggleTheme: () => void
}

export function useHome(): UseHomeReturn {
  // Mock posts data
  const posts = ref<Post[]>(
    Array.from({ length: 5 }, (_, i) => ({
      id: i + 1,
      title: `Sample Post Title #${i + 1}`,
      summary:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet.',
      author: `Author ${i + 1}`,
      date: '2025-10-30',
    }))
  )

  const authStore = useAuthStore()
  const theme = ref<'light' | 'dark'>('dark')

  // Set theme on mount
  onMounted(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
    if (savedTheme) {
      theme.value = savedTheme
    }
    document.documentElement.setAttribute('data-bs-theme', theme.value)
  })

  // Watch theme changes
  watch(theme, (newTheme) => {
    document.documentElement.setAttribute('data-bs-theme', newTheme)
    localStorage.setItem('theme', newTheme)
  })

  function toggleTheme(): void {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  return {
    posts,
    authStore,
    theme,
    toggleTheme
  }
}