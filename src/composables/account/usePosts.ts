import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from './../../stores/auth'

export interface Post {
  id: number
  title: string
  summary: string
  date: string
}

const POSTS_PER_PAGE = 5

export function usePosts() {
  const authStore = useAuthStore()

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

  /**
   * Fetch user's posts from API
   */
  async function fetchPosts(): Promise<void> {
    loading.value = true
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300))

      // In production, replace with actual API call:
      // const apiUrl = import.meta.env.VITE_API_URL
      // const response = await axios.get(`${apiUrl}/api/v1/posts/user`, {
      //   headers: {
      //     Authorization: `Bearer ${authStore.token}`
      //   }
      // })
      // posts.value = response.data

      posts.value = mockPosts
    } catch (error) {
      console.error('Failed to fetch posts:', error)
      posts.value = []
    } finally {
      loading.value = false
    }
  }

  /**
   * Delete a post by ID
   * @param postId - The ID of the post to delete
   */
  async function deletePost(postId: number): Promise<void> {
    try {
      // In production, call API to delete post
      // await axios.delete(`${apiUrl}/api/v1/posts/${postId}`)

      // Remove from local state
      posts.value = posts.value.filter(post => post.id !== postId)

      // Adjust current page if needed
      if (paginatedPosts.value.length === 0 && currentPage.value > 1) {
        currentPage.value--
      }
    } catch (error) {
      console.error('Failed to delete post:', error)
      throw error
    }
  }

  /**
   * Edit a post by ID
   * @param postId - The ID of the post to edit
   */
  function editPost(postId: number): void {
    // Navigate to edit page or open modal
    console.log('Edit post:', postId)
    // router.push({ name: 'EditPost', params: { id: postId } })
  }

  /**
   * View a post by ID
   * @param postId - The ID of the post to view
   */
  function viewPost(postId: number): void {
    // Navigate to post detail page
    console.log('View post:', postId)
    // router.push({ name: 'PostDetail', params: { id: postId } })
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

  /**
   * Navigate to a specific page
   * @param newPage - The page number to navigate to
   */
  function goToPage(newPage: number): void {
    if (newPage < 1 || newPage > totalPages.value) return
    currentPage.value = newPage

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /**
   * Format date string to human-readable format
   * @param dateString - ISO date string
   * @returns Formatted date string
   */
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
    formatDate,
    fetchPosts,
    deletePost,
    editPost,
    viewPost
  }
}