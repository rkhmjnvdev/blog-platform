import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PostForm from '../components/PostForm'
import postService from '../services/postService'

const Admin = () => {
  const [posts, setPosts] = useState(postService.getPosts())
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true'
    if (!isLoggedIn) {
      navigate('/admin-login')
    }
  }, [navigate])

  const addPost = (postData) => {
    const newPost = postService.addPost(postData)
    setPosts([newPost, ...posts])
    alert('Post created successfully!')
  }

  const deletePost = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      postService.deletePost(id)
      setPosts(posts.filter(post => post.id !== id))
      alert('Post deleted successfully!')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn')
    navigate('/')
  }

  return (
    <div className="container py-5">
      <div className="admin-header">
        <h1 className="admin-title">Admin Panel</h1>
        <button onClick={handleLogout} className="btn btn-outline">Logout</button>
      </div>
      <p className="text-center mb-4">Create a new blog post</p>
      
      <div className="admin-content">
        <div className="admin-form">
          <PostForm addPost={addPost} />
        </div>
        
        <div className="admin-posts mt-5">
          <h2 className="text-center mb-4">Manage Posts</h2>
          
          {posts.length === 0 ? (
            <div className="text-center py-5">No posts available</div>
          ) : (
            <div className="posts-list">
              {posts.map(post => (
                <div key={post.id} className="admin-post-item">
                  <div className="admin-post-info">
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    {post.image && (
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '10px', marginTop: '10px' }}
                      />
                    )}
                    <div className="admin-post-meta">
                      <span>{post.author}</span>
                      <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="admin-post-actions">
                    <button 
                      onClick={() => deletePost(post.id)}
                      className="btn btn-outline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Admin