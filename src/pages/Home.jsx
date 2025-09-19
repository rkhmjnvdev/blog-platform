import { useState, useEffect } from 'react'
import PostCard from '../components/PostCard'
import postService from '../services/postService'

const Home = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [visiblePosts, setVisiblePosts] = useState([])

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      const allPosts = postService.getPosts()
      setPosts(allPosts)
      setLoading(false)
      
      // Animate posts one by one
      allPosts.forEach((_, index) => {
        setTimeout(() => {
          setVisiblePosts(prev => [...prev, index])
        }, index * 150) // Stagger animation
      })
    }, 500)
    
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="container py-5">
        <div className="loading-container">
          <div className="loading-text">Loading posts...</div>
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div className="hero-section">
        <h1 className="hero-title">Welcome to My Creative Blog</h1>
        <p className="hero-subtitle">A collection of thoughts, ideas, and experiences</p>
      </div>
      
      {posts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h2>No posts available</h2>
          <p>Be the first to create one!</p>
          <a href="/admin" className="btn mt-4">Create Post</a>
        </div>
      ) : (
        <div className="posts-grid">
          {posts.map((post, index) => (
            <div 
              key={post.id} 
              className={`post-card-wrapper ${visiblePosts.includes(index) ? 'visible' : ''}`}
            >
              <PostCard post={post} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Home