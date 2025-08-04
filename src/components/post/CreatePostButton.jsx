import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiPlus } from 'react-icons/fi'

const CreatePostButton = ({ onPostCreated }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate('/create-post')
  }

  return (
    <button
      onClick={handleClick}
      className="w-full bg-white border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-500 hover:bg-blue-50 transition-colors duration-200"
    >
      <div className="flex items-center justify-center space-x-3">
        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
          <FiPlus className="text-white" size={20} />
        </div>
        <div className="text-left">
          <p className="text-gray-900 font-medium">Create a new post</p>
          <p className="text-sm text-gray-500">Share your thoughts with the world</p>
        </div>
      </div>
    </button>
  )
}

export default CreatePostButton