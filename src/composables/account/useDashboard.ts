import { ref, computed, onMounted } from 'vue'

export interface Post {
  id: number
  title: string
  summary: string
  date: string
}

const POSTS_PER_PAGE = 5

export function useDashboard() {
  const posts = ref<Post[]>([])
  const loading = ref(true)
  const currentPage = ref(1)

  // Mock posts data - Replace with actual API call
  const mockPosts: Post[] = Array.from({ length: 22 }, (_, i) => ({
    id: i + 1,
    title: `Sample Post Title #${i + 1}`,
    summary:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet.',
    date: '2025-10-28',
  }))

  // Fetch posts
  async function fetchPosts(): Promise<void> {
    loading.value = true
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300))

      // In production, replace with actual API call:
      // const response = await axios.get(`${apiUrl}/api/v1/posts/following`)
      // posts.value = response.data

      posts.value = mockPosts
    } catch (error) {
      console.error('Failed to fetch posts:', error)
      posts.value = []
    } finally {
      loading.value = false
    }
  }

  // Computed properties
  const totalPages = computed(() =>
    Math.ceil(posts.value.length / POSTS_PER_PAGE)
  )

  const paginatedPosts = computed(() => {
    const start = (currentPage.value - 1) * POSTS_PER_PAGE
    const end = start + POSTS_PER_PAGE
    return posts.value.slice(start, end)
  })

  const visiblePages = computed(() => {
    const pages: (number | string)[] = []
    const maxVisible = 5

    if (totalPages.value <= maxVisible) {
      // Show all pages if total is less than max
      for (let i = 1; i <= totalPages.value; i++) {
        pages.push(i)
      }
    } else {
      // Show first page, last page, current page and neighbors with ellipsis
      if (currentPage.value <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i)
        pages.push('...')
        pages.push(totalPages.value)
      } else if (currentPage.value >= totalPages.value - 2) {
        pages.push(1)
        pages.push('...')
        for (let i = totalPages.value - 3; i <= totalPages.value; i++) pages.push(i)
      } else {
        pages.push(1)
        pages.push('...')
        pages.push(currentPage.value - 1)
        pages.push(currentPage.value)
        pages.push(currentPage.value + 1)
        pages.push('...')
        pages.push(totalPages.value)
      }
    }

    return pages
  })

  // Methods
  function goToPage(newPage: number): void {
    if (newPage < 1 || newPage > totalPages.value) return
    currentPage.value = newPage

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function formatDate(dateString: string): string {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return 'Today'
    if (diffDays === 1) return 'Yesterday'
    if (diffDays < 7) return `${diffDays} days ago`

    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  // Lifecycle
  onMounted(() => {
    fetchPosts()
  })

  return {
    posts,
    loading,
    paginatedPosts,
    currentPage,
    totalPages,
    visiblePages,
    goToPage,
    formatDate,  // ← Make sure this is returned
    fetchPosts
  }
}