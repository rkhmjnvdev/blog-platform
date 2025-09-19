import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import PostDetail from '../components/PostDetail'
import postService from '../services/postService'

const PostPage = () => {
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const { id } = useParams()

  useEffect(() => {
    const timer = setTimeout(() => {
      const foundPost = postService.getPostById(id)
      setPost(foundPost)
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [id])

  if (loading) {
    return <div className="text-center py-5">Loading post...</div>
  }

  return (
    <div className="container py-5">
      <Link to="/" className="btn btn-outline mb-4">← Back to Home</Link>
      <PostDetail post={post} />
    </div>
  )
}

export default PostPage