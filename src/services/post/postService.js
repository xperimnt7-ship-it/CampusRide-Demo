import apiClient from '../api/apiClient'

class PostService {
  async createPost(postData) {
    try {
      const formData = new FormData()
      formData.append('content', postData.content)
      if (postData.image) {
        formData.append('image', postData.image)
      }

      const response = await apiClient.post('/posts', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create post')
    }
  }

  async getPosts(page = 1, limit = 10) {
    try {
      const response = await apiClient.get(`/posts?page=${page}&limit=${limit}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch posts')
    }
  }

  async getPost(postId) {
    try {
      const response = await apiClient.get(`/posts/${postId}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch post')
    }
  }

  async likePost(postId) {
    try {
      const response = await apiClient.post(`/posts/${postId}/like`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to like post')
    }
  }

  async unlikePost(postId) {
    try {
      const response = await apiClient.delete(`/posts/${postId}/like`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to unlike post')
    }
  }

  async addComment(postId, comment) {
    try {
      const response = await apiClient.post(`/posts/${postId}/comments`, { content: comment })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to add comment')
    }
  }

  async deletePost(postId) {
    try {
      const response = await apiClient.delete(`/posts/${postId}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete post')
    }
  }

  async getUserPosts(userId, page = 1, limit = 10) {
    try {
      const response = await apiClient.get(`/users/${userId}/posts?page=${page}&limit=${limit}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch user posts')
    }
  }
}

export const postService = new PostService()