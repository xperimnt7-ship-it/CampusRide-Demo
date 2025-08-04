import { useState, useEffect } from 'react'
import { postService } from '../../services/post/postService'
import PostCard from '../../components/post/PostCard'
import CreatePostButton from '../../components/post/CreatePostButton'
import { FiLoader } from 'react-icons/fi'

const Home = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async (pageNum = 1) => {
    try {
      setLoading(true)
      const response = await postService.getPosts(pageNum)
      
      if (pageNum === 1) {
        setPosts(response.posts)
      } else {
        setPosts(prev => [...prev, ...response.posts])
      }
      
      setHasMore(response.posts.length === 10) // Assuming 10 is the limit
      setPage(pageNum)
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      fetchPosts(page + 1)
    }
  }

  const handlePostUpdate = (postId, updatedPost) => {
    setPosts(prev => 
      prev.map(post => 
        post._id === postId ? { ...post, ...updatedPost } : post
      )
    )
  }

  const handlePostDelete = (postId) => {
    setPosts(prev => prev.filter(post => post._id !== postId))
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <CreatePostButton onPostCreated={(newPost) => setPosts(prev => [newPost, ...prev])} />
      
      <div className="space-y-4">
        {posts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            onUpdate={handlePostUpdate}
            onDelete={handlePostDelete}
          />
        ))}
      </div>

      {loading && (
        <div className="flex justify-center py-4">
          <FiLoader className="animate-spin h-6 w-6 text-blue-600" />
        </div>
      )}

      {!loading && hasMore && (
        <div className="flex justify-center">
          <button
            onClick={handleLoadMore}
            className="btn-secondary"
          >
            Load More
          </button>
        </div>
      )}

      {!loading && !hasMore && posts.length > 0 && (
        <div className="text-center text-gray-500 py-4">
          No more posts to load
        </div>
      )}

      {!loading && posts.length === 0 && (
        <div className="text-center py-8">
          <div className="text-gray-400 text-6xl mb-4">📝</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
          <p className="text-gray-500">Be the first to share something!</p>
        </div>
      )}
    </div>
  )
}

export default Home