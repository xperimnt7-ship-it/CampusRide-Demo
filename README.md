# Post App Frontend

A modern React-based social media application where users can create posts, follow others, like and comment on posts.

## Features

- 🔐 **Authentication**: User registration and login with JWT tokens
- 📝 **Posts**: Create, read, update, and delete posts with text and images
- ❤️ **Likes**: Like and unlike posts
- 💬 **Comments**: Add comments to posts
- 👥 **Follow System**: Follow and unfollow other users
- 👤 **User Profiles**: View user profiles with their posts
- 🔍 **Search**: Search for users
- 📱 **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: React 18 with Vite
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form
- **HTTP Client**: Axios
- **Icons**: React Icons
- **Notifications**: React Hot Toast
- **Date Formatting**: date-fns

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── auth/           # Authentication components
│   ├── post/           # Post-related components
│   ├── user/           # User-related components
│   └── ui/             # General UI components
├── pages/              # Page components
│   ├── auth/           # Authentication pages
│   ├── post/           # Post pages
│   └── user/           # User pages
├── services/           # API services
│   ├── api/            # API client configuration
│   ├── auth/           # Authentication services
│   ├── post/           # Post services
│   └── user/           # User services
├── store/              # State management
├── styles/             # Global styles
├── utils/              # Utility functions
└── hooks/              # Custom React hooks
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd post-app-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
VITE_API_URL=http://localhost:4000/api
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## API Endpoints

The frontend expects the following API endpoints from your backend:

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /auth/verify` - Verify JWT token
- `POST /auth/logout` - User logout

### Posts
- `GET /posts` - Get all posts (with pagination)
- `POST /posts` - Create a new post
- `GET /posts/:id` - Get a specific post
- `DELETE /posts/:id` - Delete a post
- `POST /posts/:id/like` - Like a post
- `DELETE /posts/:id/like` - Unlike a post
- `POST /posts/:id/comments` - Add a comment to a post

### Users
- `GET /users/:id` - Get user profile
- `PUT /users/profile` - Update user profile
- `POST /users/:id/follow` - Follow a user
- `DELETE /users/:id/follow` - Unfollow a user
- `GET /users/:id/followers` - Get user followers
- `GET /users/:id/following` - Get user following
- `GET /users/search` - Search users

## Key Components

### Authentication
- **Login/Register**: Forms with validation and error handling
- **ProtectedRoute**: Route guard for authenticated users
- **AuthStore**: Zustand store for authentication state

### Posts
- **PostCard**: Displays individual posts with like/comment functionality
- **CreatePost**: Form for creating new posts with image upload
- **PostDetail**: Detailed view of a single post with all comments

### Users
- **Profile**: User profile page with posts and follow functionality
- **Navbar**: Navigation with search and user menu

## State Management

The application uses Zustand for state management with the following stores:

- **authStore**: Manages authentication state, user data, and auth actions
- Persistent storage for user session

## Styling

The application uses Tailwind CSS for styling with:
- Responsive design
- Custom component classes
- Consistent color scheme
- Modern UI/UX patterns

## Error Handling

- Global error handling with toast notifications
- Form validation with React Hook Form
- API error handling with axios interceptors
- Loading states for better UX

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.