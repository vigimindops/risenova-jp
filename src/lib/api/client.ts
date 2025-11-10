import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios'

/**
 * API Client Configuration
 * Handles authentication, error handling, and request/response interceptors
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Request interceptor - Add auth token
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        // Get token from localStorage (client-side) or cookies (server-side)
        if (typeof window !== 'undefined') {
          const token = localStorage.getItem('auth_token')
          if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`
          }
        }
        return config
      },
      (error: AxiosError) => {
        return Promise.reject(error)
      }
    )

    // Response interceptor - Handle errors and token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

        // Handle 401 Unauthorized - Token expired or invalid
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true

          // Clear token and redirect to login (client-side only)
          if (typeof window !== 'undefined') {
            localStorage.removeItem('auth_token')
            // Optionally redirect to login page
            // window.location.href = '/login'
          }

          return Promise.reject(error)
        }

        return Promise.reject(error)
      }
    )
  }

  /**
   * Get the axios instance
   */
  getInstance(): AxiosInstance {
    return this.client
  }

  /**
   * Set authentication token
   */
  setAuthToken(token: string) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token)
    }
  }

  /**
   * Clear authentication token
   */
  clearAuthToken() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token')
    }
  }

  /**
   * Make a GET request
   */
  async get<T>(url: string, config?: InternalAxiosRequestConfig) {
    const response = await this.client.get<T>(url, config)
    return response.data
  }

  /**
   * Make a POST request
   */
  async post<T>(url: string, data?: any, config?: InternalAxiosRequestConfig) {
    const response = await this.client.post<T>(url, data, config)
    return response.data
  }

  /**
   * Make a PUT request
   */
  async put<T>(url: string, data?: any, config?: InternalAxiosRequestConfig) {
    const response = await this.client.put<T>(url, data, config)
    return response.data
  }

  /**
   * Make a PATCH request
   */
  async patch<T>(url: string, data?: any, config?: InternalAxiosRequestConfig) {
    const response = await this.client.patch<T>(url, data, config)
    return response.data
  }

  /**
   * Make a DELETE request
   */
  async delete<T>(url: string, config?: InternalAxiosRequestConfig) {
    const response = await this.client.delete<T>(url, config)
    return response.data
  }

  /**
   * Upload file with FormData
   */
  async uploadFile<T>(url: string, file: File, additionalData?: Record<string, any>) {
    const formData = new FormData()
    formData.append('file', file)
    
    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, String(value))
      })
    }

    const response = await this.client.post<T>(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  }
}

// Export singleton instance
export const apiClient = new ApiClient()

// Export default axios instance for direct use if needed
export default apiClient.getInstance()

