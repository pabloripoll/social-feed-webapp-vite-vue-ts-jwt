import { ref, onMounted, type Ref } from 'vue'
import { useAuthStore } from './../../stores/auth'
import axios, { type AxiosError } from 'axios'

export interface Profile {
  name?: string
  email?: string
  username?: string
  avatar?: string
}

interface ErrorResponse {
  message?: string
}

export function useProfile() {
  const authStore = useAuthStore()
  const apiUrl = import.meta.env.VITE_API_URL

  const profile = ref<Profile | null>(null)
  const error = ref('')
  const loading = ref(true)
  const avatarUploading = ref(false)
  const fileInputRef = ref<HTMLInputElement | null>(null)

  /**
   * Fetch user profile from API
   */
  async function fetchProfile(): Promise<void> {
    loading.value = true
    error.value = ''

    try {
      const response = await axios.get<Profile>(
        `${apiUrl}/api/v1/account/profile`,
        {
          headers: {
            Authorization: `Bearer ${authStore.token}`
          }
        }
      )

      profile.value = response.data
    } catch (err) {
      const axiosError = err as AxiosError<ErrorResponse>
      error.value = axiosError.response?.data?.message || 'Failed to load profile'
      console.error('Failed to fetch profile:', err)
    } finally {
      loading.value = false
    }
  }

  /**
   * Handle avatar upload
   * @param event - File input change event
   */
  async function handleAvatarUpload(event: Event): Promise<void> {
    const target = event.target as HTMLInputElement
    const file = target.files?.[0]

    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      error.value = 'Please select a valid image file'
      return
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024
    if (file.size > maxSize) {
      error.value = 'Image size must be less than 5MB'
      return
    }

    avatarUploading.value = true
    error.value = ''

    const formData = new FormData()
    formData.append('avatar', file)

    try {
      const response = await axios.post<Profile>(
        `${apiUrl}/api/v1/account/profile/avatar`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${authStore.token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      )

      if (response.data.avatar && profile.value) {
        profile.value.avatar = response.data.avatar
      }

      // Clear file input
      if (fileInputRef.value) {
        fileInputRef.value.value = ''
      }
    } catch (err) {
      const axiosError = err as AxiosError<ErrorResponse>
      error.value = axiosError.response?.data?.message || 'Failed to upload avatar'
      console.error('Failed to upload avatar:', err)
    } finally {
      avatarUploading.value = false
    }
  }

  /**
   * Trigger the hidden file input click
   */
  function triggerFileInput(): void {
    fileInputRef.value?.click()
  }

  /**
   * Update profile information
   * @param updates - Profile fields to update
   */
  async function updateProfile(updates: Partial<Profile>): Promise<void> {
    try {
      const response = await axios.put<Profile>(
        `${apiUrl}/api/v1/account/profile`,
        updates,
        {
          headers: {
            Authorization: `Bearer ${authStore.token}`
          }
        }
      )

      profile.value = response.data
    } catch (err) {
      const axiosError = err as AxiosError<ErrorResponse>
      error.value = axiosError.response?.data?.message || 'Failed to update profile'
      throw err
    }
  }

  // Lifecycle
  onMounted(() => {
    fetchProfile()
  })

  return {
    profile,
    error,
    loading,
    avatarUploading,
    fileInputRef,
    handleAvatarUpload,
    triggerFileInput,
    fetchProfile,
    updateProfile
  }
}