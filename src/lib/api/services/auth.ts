import { apiClient } from '../client'

/**
 * Authentication Service
 * Handles user authentication, registration, and profile management
 */

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  name: string
  phone?: string
}

export interface AuthResponse {
  token?: string
  access_token?: string
  refresh_token?: string
  user: {
    id: string
    email: string
    name: string
    phone?: string
  }
}

export interface User {
  id: string
  email: string
  name: string
  phone?: string
  createdAt?: string
  updatedAt?: string
}

class AuthService {
  /**
   * Login user
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/api/v1/auth/login', credentials)
      
      // Store token if available
      const token = response.access_token || response.token
      if (token) {
        apiClient.setAuthToken(token)
      }
      
      return response
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Login failed')
    }
  }

  /**
   * Register new user
   */
  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/api/v1/auth/register', data)
      
      // Store token if available
      const token = response.access_token || response.token
      if (token) {
        apiClient.setAuthToken(token)
      }
      
      return response
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Registration failed')
    }
  }

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<User> {
    try {
      const response = await apiClient.get<User>('/api/v1/auth/me')
      return response
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Failed to get user profile')
    }
  }

  /**
   * Logout user
   */
  logout(): void {
    apiClient.clearAuthToken()
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false
    return !!localStorage.getItem('auth_token')
  }
}

// Export singleton instance
export const authService = new AuthService()

