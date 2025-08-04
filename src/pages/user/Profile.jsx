import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { userService } from '../../services/user/userService'
import { postService } from '../../services/post/postService'
import PostCard from '../../components/post/PostCard'
import { FiUserPlus, FiUserCheck, FiUsers, FiGrid } from 'react-icons/fi'
import toast from 'react-hot-toast'

const Profile = () => {
  const { userId } = useParams()
  const { user: currentUser } = useAuthStore()
  const [user, setUser] = useState(null)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [isFollowing, setIsFollowing] = useState(false)
  const [followersCount, setFollowersCount] = useState(0)
  const [followingCount, setFollowingCount] = useState(0)

  useEffect(() => {
    fetchUserData()
  }, [userId])

  const fetchUserData = async () => {
    try {
      setLoading(true)
      const [userData, postsData] = await Promise.all([
        userService.getUserProfile(userId),
        postService.getUserPosts(userId)
      ])
      
      setUser(userData.user)
      setPosts(postsData.posts)
      setIsFollowing(userData.user.followers?.includes(currentUser?.id))
      setFollowersCount(userData.user.followers?.length || 0)
      setFollowingCount(userData.user.following?.length || 0)
    } catch (error) {
      toast.error('Failed to load user profile')
    } finally {
      setLoading(false)
    }
  }

  const handleFollow = async () => {
    try {
      if (isFollowing) {
        await userService.unfollowUser(userId)
        setFollowersCount(prev => prev - 1)
        toast.success('Unfollowed successfully')
      } else {
        await userService.followUser(userId)
        setFollowersCount(prev => prev + 1)
        toast.success('Followed successfully')
      }
      setIsFollowing(!isFollowing)
    } catch (error) {
      toast.error('Failed to update follow status')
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

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="text-center py-8">
        <h2 className="text-xl font-medium text-gray-900">User not found</h2>
      </div>
    )
  }

  const isOwnProfile = currentUser?.id === userId

  return (
    <div className="max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="card mb-6">
        <div className="flex items-start space-x-6">
          <img
            src={user.avatar || 'https://via.placeholder.com/120'}
            alt={user.username}
            className="w-24 h-24 rounded-full object-cover"
          />
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{user.username}</h1>
                <p className="text-gray-600">{user.email}</p>
                {user.bio && (
                  <p className="text-gray-700 mt-2">{user.bio}</p>
                )}
              </div>
              
              {!isOwnProfile && (
                <button
                  onClick={handleFollow}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    isFollowing
                      ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {isFollowing ? (
                    <>
                      <FiUserCheck size={16} />
                      <span>Following</span>
                    </>
                  ) : (
                    <>
                      <FiUserPlus size={16} />
                      <span>Follow</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="flex space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{posts.length}</div>
                <div className="text-sm text-gray-600">Posts</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{followersCount}</div>
                <div className="text-sm text-gray-600">Followers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{followingCount}</div>
                <div className="text-sm text-gray-600">Following</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Posts Section */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <FiGrid size={20} className="text-gray-600" />
          <h2 className="text-xl font-semibold text-gray-900">Posts</h2>
        </div>

        {posts.length > 0 ? (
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
        ) : (
          <div className="text-center py-8">
            <div className="text-gray-400 text-6xl mb-4">📝</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
            <p className="text-gray-500">
              {isOwnProfile 
                ? "You haven't created any posts yet. Start sharing your thoughts!"
                : `${user.username} hasn't created any posts yet.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile