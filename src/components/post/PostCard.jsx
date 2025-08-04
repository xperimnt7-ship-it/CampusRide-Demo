import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { postService } from '../../services/post/postService'
import { formatDistanceToNow } from 'date-fns'
import { FiHeart, FiMessageCircle, FiShare2, FiMoreVertical, FiTrash2 } from 'react-icons/fi'
import toast from 'react-hot-toast'

const PostCard = ({ post, onUpdate, onDelete }) => {
  const { user } = useAuthStore()
  const [isLiked, setIsLiked] = useState(post.likes?.includes(user?.id))
  const [likeCount, setLikeCount] = useState(post.likes?.length || 0)
  const [showComments, setShowComments] = useState(false)
  const [comment, setComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleLike = async () => {
    try {
      if (isLiked) {
        await postService.unlikePost(post._id)
        setLikeCount(prev => prev - 1)
      } else {
        await postService.likePost(post._id)
        setLikeCount(prev => prev + 1)
      }
      setIsLiked(!isLiked)
    } catch (error) {
      toast.error('Failed to update like')
    }
  }

  const handleComment = async (e) => {
    e.preventDefault()
    if (!comment.trim()) return

    setIsSubmitting(true)
    try {
      const response = await postService.addComment(post._id, comment)
      onUpdate(post._id, {
        comments: [...(post.comments || []), response.comment]
      })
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
      await postService.deletePost(post._id)
      onDelete(post._id)
      toast.success('Post deleted successfully')
    } catch (error) {
      toast.error('Failed to delete post')
    }
  }

  const canDelete = user?.id === post.author?._id

  return (
    <div className="card">
      {/* Post Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Link to={`/profile/${post.author?._id}`}>
            <img
              src={post.author?.avatar || 'https://via.placeholder.com/40'}
              alt={post.author?.username}
              className="w-10 h-10 rounded-full object-cover"
            />
          </Link>
          <div>
            <Link 
              to={`/profile/${post.author?._id}`}
              className="font-medium text-gray-900 hover:text-blue-600"
            >
              {post.author?.username}
            </Link>
            <p className="text-sm text-gray-500">
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </p>
          </div>
        </div>
        
        {canDelete && (
          <div className="relative">
            <button className="p-1 text-gray-400 hover:text-gray-600">
              <FiMoreVertical size={16} />
            </button>
            <div className="absolute right-0 mt-1 w-32 bg-white rounded-lg shadow-lg border z-10">
              <button
                onClick={handleDelete}
                className="flex items-center w-full px-3 py-2 text-red-600 hover:bg-gray-100 text-sm"
              >
                <FiTrash2 className="mr-2" size={14} />
                Delete
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <p className="text-gray-900 whitespace-pre-wrap">{post.content}</p>
        {post.image && (
          <img
            src={post.image}
            alt="Post"
            className="mt-3 rounded-lg max-w-full h-auto"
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
            <span className="text-sm">{likeCount}</span>
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors"
          >
            <FiMessageCircle size={18} />
            <span className="text-sm">{post.comments?.length || 0}</span>
          </button>

          <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors">
            <FiShare2 size={18} />
            <span className="text-sm">Share</span>
          </button>
        </div>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 pt-4 border-t">
          {/* Add Comment */}
          <form onSubmit={handleComment} className="mb-4">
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
          <div className="space-y-3">
            {post.comments?.map((comment) => (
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
        </div>
      )}
    </div>
  )
}

export default PostCard