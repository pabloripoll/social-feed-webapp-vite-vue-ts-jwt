import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore, type User } from './../stores/auth'
import axios, { type AxiosError } from 'axios'

interface ErrorResponse {
  message?: string
}

interface RegisterResponse {
  message?: string
  token?: string
  user?: User
}

export function useSignUp() {
  const router = useRouter()
  const authStore = useAuthStore()

  const apiUrl = import.meta.env.VITE_API_URL

  // Form fields
  const nickname = ref('')
  const email = ref('')
  const password = ref('')
  const passwordConfirm = ref('')

  // State
  const message = ref('')
  const loading = ref(false)
  const messageType = ref<'success' | 'error'>('error')

  // Validation
  const isFormValid = computed(() => {
    return (
      nickname.value.trim() !== '' &&
      email.value.trim() !== '' &&
      email.value.includes('@') &&
      password.value.length >= 6 &&
      passwordConfirm.value.length >= 6 &&
      password.value === passwordConfirm.value
    )
  })

  async function handleSubmit(): Promise<void> {
    // Reset message
    message.value = ''

    // Validate passwords match
    if (password.value !== passwordConfirm.value) {
      message.value = 'Passwords do not match'
      messageType.value = 'error'
      return
    }

    // Validate password length
    if (password.value.length < 6) {
      message.value = 'Password must be at least 6 characters'
      messageType.value = 'error'
      return
    }

    // Validate email format
    if (!email.value.includes('@')) {
      message.value = 'Please enter a valid email address'
      messageType.value = 'error'
      return
    }

    loading.value = true

    try {
      // Register user
      const response = await axios.post<RegisterResponse>(
        `${apiUrl}/api/v1/auth/register`,
        {
          nickname: nickname.value,
          email: email.value,
          password: password.value
        }
      )

      if (response.status === 200 || response.status === 201) {
        message.value = 'Registration successful! Redirecting to sign in...'
        messageType.value = 'success'

        const registeredEmail = email.value

        // Clear form
        nickname.value = ''
        email.value = ''
        password.value = ''
        passwordConfirm.value = ''

        // Redirect to sign in after 2 seconds
        setTimeout(() => {
          router.push({
            name: 'SignIn',
            query: { email: registeredEmail }
          })
        }, 2000)
      } else {
        message.value = response.data?.message || 'Registration failed'
        messageType.value = 'error'
      }
    } catch (err) {
      const axiosError = err as AxiosError<ErrorResponse>

      if (axiosError.response?.status === 409) {
        message.value = 'Email already registered. Please sign in.'
        messageType.value = 'error'
      } else if (axiosError.response?.status === 400) {
        message.value = axiosError.response.data?.message || 'Invalid registration data'
        messageType.value = 'error'
      } else if (axiosError.code === 'ERR_NETWORK') {
        message.value = 'Network error. Please check your connection.'
        messageType.value = 'error'
      } else {
        message.value = axiosError.response?.data?.message || 'Registration failed. Please try again.'
        messageType.value = 'error'
      }

      console.error('Registration error:', axiosError)
    } finally {
      loading.value = false
    }
  }

  return {
    nickname,
    email,
    password,
    passwordConfirm,
    message,
    loading,
    messageType,
    isFormValid,
    handleSubmit
  }
}