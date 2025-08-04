import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { postService } from '../../services/post/postService'
import { useAuthStore } from '../../store/authStore'
import { formatDistanceToNow } from 'date-fns'
import { FiHeart, FiMessageCircle, FiShare2, FiArrowLeft, FiTrash2 } from 'react-icons/fi'
import toast from 'react-hot-toast'

const PostDetail = () => {
  const { postId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [comment, setComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    fetchPost()
  }, [postId])

  const fetchPost = async () => {
    try {
      setLoading(true)
      const response = await postService.getPost(postId)
      setPost(response.post)
    } catch (error) {
      toast.error('Failed to load post')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleLike = async () => {
    try {
      const isLiked = post.likes?.includes(user?.id)
      if (isLiked) {
        await postService.unlikePost(postId)
        setPost(prev => ({
          ...prev,
          likes: prev.likes.filter(id => id !== user?.id)
        }))
      } else {
        await postService.likePost(postId)
        setPost(prev => ({
          ...prev,
          likes: [...(prev.likes || []), user?.id]
        }))
      }
    } catch (error) {
      toast.error('Failed to update like')
    }
  }

  const handleComment = async (e) => {
    e.preventDefault()
    if (!comment.trim()) return

    setIsSubmitting(true)
    try {
      const response = await postService.addComment(postId, comment)
      setPost(prev => ({
        ...prev,
        comments: [...(prev.comments || []), response.comment]
      }))
      setComment('')
      toast.success('Comment added successfully')
    } catch (error) {
      toast.error('Failed to add comment')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return

    try {
      await postService.deletePost(postId)
      toast.success('Post deleted successfully')
      navigate('/')
    } catch (error) {
      toast.error('Failed to delete post')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="text-center py-8">
        <h2 className="text-xl font-medium text-gray-900">Post not found</h2>
      </div>
    )
  }

  const isLiked = post.likes?.includes(user?.id)
  const canDelete = user?.id === post.author?._id

  return (
    <div className="max-w-2xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <FiArrowLeft size={16} />
        <span>Back</span>
      </button>

      {/* Post */}
      <div className="card">
        {/* Post Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <img
              src={post.author?.avatar || 'https://via.placeholder.com/40'}
              alt={post.author?.username}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-medium text-gray-900">{post.author?.username}</h3>
              <p className="text-sm text-gray-500">
                {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>
          
          {canDelete && (
            <button
              onClick={handleDelete}
              className="p-2 text-red-500 hover:text-red-700 transition-colors"
            >
              <FiTrash2 size={16} />
            </button>
          )}
        </div>

        {/* Post Content */}
        <div className="mb-6">
          <p className="text-gray-900 whitespace-pre-wrap mb-4">{post.content}</p>
          {post.image && (
            <img
              src={post.image}
              alt="Post"
              className="rounded-lg max-w-full h-auto"
            />
          )}
        </div>

        {/* Post Actions */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center space-x-6">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 ${
                isLiked ? 'text-red-500' : 'text-gray-500'
              } hover:text-red-500 transition-colors`}
            >
              <FiHeart size={18} fill={isLiked ? 'currentColor' : 'none'} />
              <span className="text-sm">{post.likes?.length || 0}</span>
            </button>

            <div className="flex items-center space-x-2 text-gray-500">
              <FiMessageCircle size={18} />
              <span className="text-sm">{post.comments?.length || 0}</span>
            </div>

            <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors">
              <FiShare2 size={18} />
              <span className="text-sm">Share</span>
            </button>
          </div>
        </div>

        {/* Comments Section */}
        <div className="mt-6 pt-6 border-t">
          {/* Add Comment */}
          <form onSubmit={handleComment} className="mb-6">
            <div className="flex space-x-2">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 input-field"
                disabled={isSubmitting}
              />
              <button
                type="submit"
                disabled={isSubmitting || !comment.trim()}
                className="btn-primary px-4"
              >
                {isSubmitting ? 'Posting...' : 'Post'}
              </button>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">
              Comments ({post.comments?.length || 0})
            </h3>
            
            {post.comments?.length > 0 ? (
              <div className="space-y-4">
                {post.comments.map((comment) => (
                  <div key={comment._id} className="flex space-x-3">
                    <img
                      src={comment.author?.avatar || 'https://via.placeholder.com/32'}
                      alt={comment.author?.username}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-sm text-gray-900">
                            {comment.author?.username}
                          </span>
                          <span className="text-xs text-gray-500">
                            {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{comment.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4 text-gray-500">
                No comments yet. Be the first to comment!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostDetail