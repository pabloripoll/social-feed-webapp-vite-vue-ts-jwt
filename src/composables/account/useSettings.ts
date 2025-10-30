import { ref, onMounted } from 'vue'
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

export function useSettings() {
  const authStore = useAuthStore()
  const apiUrl = import.meta.env.VITE_API_URL

  // State
  const profile = ref<Profile | null>(null)
  const nickname = ref('')
  const password = ref('')
  const passwordConfirm = ref('')
  const showPassword = ref(false)
  const showPasswordConfirm = ref(false)
  const error = ref('')
  const success = ref('')
  const loading = ref(true)
  const avatarUploading = ref(false)
  const saving = ref(false)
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
      nickname.value = response.data.name || ''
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
   */
  async function handleAvatarUpload(event: Event): Promise<void> {
    const target = event.target as HTMLInputElement
    const file = target.files?.[0]

    if (!file) return

    // Validate file
    if (!file.type.startsWith('image/')) {
      error.value = 'Please select a valid image file'
      return
    }

    const maxSize = 5 * 1024 * 1024 // 5MB
    if (file.size > maxSize) {
      error.value = 'Image size must be less than 5MB'
      return
    }

    avatarUploading.value = true
    error.value = ''
    success.value = ''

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

      success.value = 'Avatar updated successfully!'

      // Clear file input
      if (fileInputRef.value) {
        fileInputRef.value.value = ''
      }
    } catch (err) {
      const axiosError = err as AxiosError<ErrorResponse>
      error.value = axiosError.response?.data?.message || 'Failed to upload avatar'
    } finally {
      avatarUploading.value = false
    }
  }

  /**
   * Handle avatar deletion
   */
  async function handleAvatarDelete(): Promise<void> {
    if (!window.confirm('Are you sure you want to delete your avatar?')) {
      return
    }

    avatarUploading.value = true
    error.value = ''
    success.value = ''

    try {
      await axios.delete(
        `${apiUrl}/api/v1/account/profile/avatar`,
        {
          headers: {
            Authorization: `Bearer ${authStore.token}`
          }
        }
      )

      if (profile.value) {
        profile.value.avatar = undefined
      }

      success.value = 'Avatar deleted successfully!'
    } catch (err) {
      const axiosError = err as AxiosError<ErrorResponse>
      error.value = axiosError.response?.data?.message || 'Failed to delete avatar'
    } finally {
      avatarUploading.value = false
    }
  }

  /**
   * Save nickname
   */
  async function handleSaveNickname(): Promise<void> {
    saving.value = true
    error.value = ''
    success.value = ''

    try {
      await axios.patch(
        `${apiUrl}/api/v1/account/profile`,
        { name: nickname.value },
        {
          headers: {
            Authorization: `Bearer ${authStore.token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      if (profile.value) {
        profile.value.name = nickname.value
      }

      success.value = 'Nickname updated successfully!'
    } catch (err) {
      const axiosError = err as AxiosError<ErrorResponse>
      error.value = axiosError.response?.data?.message || 'Failed to update nickname'
    } finally {
      saving.value = false
    }
  }

  /**
   * Save password
   */
  async function handleSavePassword(): Promise<void> {
    // Validate passwords match
    if (password.value !== passwordConfirm.value) {
      error.value = 'Passwords do not match'
      return
    }

    // Validate password length
    if (password.value.length < 6) {
      error.value = 'Password must be at least 6 characters'
      return
    }

    saving.value = true
    error.value = ''
    success.value = ''

    try {
      await axios.patch(
        `${apiUrl}/api/v1/account/profile`,
        { password: password.value },
        {
          headers: {
            Authorization: `Bearer ${authStore.token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      success.value = 'Password updated successfully!'

      // Clear password fields
      password.value = ''
      passwordConfirm.value = ''
    } catch (err) {
      const axiosError = err as AxiosError<ErrorResponse>
      error.value = axiosError.response?.data?.message || 'Failed to update password'
    } finally {
      saving.value = false
    }
  }

  /**
   * Toggle password visibility
   */
  function togglePasswordVisibility(): void {
    showPassword.value = !showPassword.value
  }

  /**
   * Toggle password confirm visibility
   */
  function togglePasswordConfirmVisibility(): void {
    showPasswordConfirm.value = !showPasswordConfirm.value
  }

  /**
   * Trigger file input click
   */
  function triggerFileInput(): void {
    fileInputRef.value?.click()
  }

  // Lifecycle
  onMounted(() => {
    fetchProfile()
  })

  return {
    profile,
    nickname,
    password,
    passwordConfirm,
    showPassword,
    showPasswordConfirm,
    error,
    success,
    loading,
    avatarUploading,
    saving,
    fileInputRef,
    togglePasswordVisibility,
    togglePasswordConfirmVisibility,
    handleAvatarUpload,
    handleAvatarDelete,
    triggerFileInput,
    handleSaveNickname,
    handleSavePassword,
    fetchProfile
  }
}