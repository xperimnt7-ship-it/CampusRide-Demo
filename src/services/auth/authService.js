import apiClient from '../api/apiClient'

class AuthService {
  async login(credentials) {
    try {
      const response = await apiClient.post('/auth/login', credentials)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Login failed')
    }
  }

  async register(userData) {
    try {
      const response = await apiClient.post('/auth/register', userData)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Registration failed')
    }
  }

  async verifyToken() {
    try {
      const response = await apiClient.get('/auth/verify')
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Token verification failed')
    }
  }

  async logout() {
    try {
      await apiClient.post('/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }
}

export const authService = new AuthService()