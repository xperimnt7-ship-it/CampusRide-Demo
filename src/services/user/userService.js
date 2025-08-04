import apiClient from '../api/apiClient'

class UserService {
  async getUserProfile(userId) {
    try {
      const response = await apiClient.get(`/users/${userId}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch user profile')
    }
  }

  async updateProfile(userData) {
    try {
      const formData = new FormData()
      Object.keys(userData).forEach(key => {
        if (userData[key] !== null && userData[key] !== undefined) {
          formData.append(key, userData[key])
        }
      })

      const response = await apiClient.put('/users/profile', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update profile')
    }
  }

  async followUser(userId) {
    try {
      const response = await apiClient.post(`/users/${userId}/follow`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to follow user')
    }
  }

  async unfollowUser(userId) {
    try {
      const response = await apiClient.delete(`/users/${userId}/follow`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to unfollow user')
    }
  }

  async getFollowers(userId, page = 1, limit = 20) {
    try {
      const response = await apiClient.get(`/users/${userId}/followers?page=${page}&limit=${limit}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch followers')
    }
  }

  async getFollowing(userId, page = 1, limit = 20) {
    try {
      const response = await apiClient.get(`/users/${userId}/following?page=${page}&limit=${limit}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch following')
    }
  }

  async searchUsers(query, page = 1, limit = 10) {
    try {
      const response = await apiClient.get(`/users/search?q=${query}&page=${page}&limit=${limit}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to search users')
    }
  }
}

export const userService = new UserService()