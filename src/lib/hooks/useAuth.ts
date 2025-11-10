import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { authService, type LoginCredentials, type RegisterData } from '@/lib/api/services/auth'
import { useToast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'

export function useAuth() {
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const router = useRouter()

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: (data) => {
      // Store tokens
      if (typeof window !== 'undefined') {
        const token = data.access_token || data.token
        if (token) {
          localStorage.setItem('auth_token', token)
        }
        if (data.refresh_token) {
          localStorage.setItem('refresh_token', data.refresh_token)
        }
      }
      queryClient.setQueryData(['auth', 'user'], data.user)
      toast({
        title: 'Login Successful',
        description: 'Welcome back!',
        variant: 'success',
      })
      router.push('/dashboard')
    },
    onError: (error: any) => {
      toast({
        title: 'Login Failed',
        description: error.message || 'Invalid email or password.',
        variant: 'destructive',
      })
    },
  })

  const registerMutation = useMutation({
    mutationFn: (data: RegisterData) => authService.register(data),
    onSuccess: (data) => {
      if (typeof window !== 'undefined') {
        const token = data.access_token || data.token
        if (token) {
          localStorage.setItem('auth_token', token)
        }
        if (data.refresh_token) {
          localStorage.setItem('refresh_token', data.refresh_token)
        }
      }
      queryClient.setQueryData(['auth', 'user'], data.user)
      toast({
        title: 'Registration Successful',
        description: 'Account created successfully!',
        variant: 'success',
      })
      router.push('/dashboard')
    },
    onError: (error: any) => {
      toast({
        title: 'Registration Failed',
        description: error.message || 'Failed to create account. Please try again.',
        variant: 'destructive',
      })
    },
  })

  const logoutMutation = useMutation({
    mutationFn: async () => {
      authService.logout()
      return Promise.resolve()
    },
    onSuccess: () => {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('refresh_token')
      }
      queryClient.clear()
      router.push('/')
      toast({
        title: 'Logged Out',
        description: 'You have been logged out successfully.',
      })
    },
  })

  const { data: user } = useQuery({
    queryKey: ['auth', 'user'],
    queryFn: () => authService.getCurrentUser(),
    enabled: typeof window !== 'undefined' && !!localStorage.getItem('auth_token'),
    retry: false,
  })

  return {
    user,
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout: logoutMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
  }
}

