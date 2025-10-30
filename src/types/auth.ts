export interface User {
  id: number | string
  email: string
  name?: string
  avatar?: string
  // Add other user properties as needed
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  user: User
  expiresIn?: number
}

export interface ApiError {
  message: string
  errors?: Record<string, string[]>
  statusCode?: number
}