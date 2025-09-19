import { Link } from 'react-router-dom'

const PostCard = ({ post }) => {
  return (
    <div className="card">
      <div className="card-header">
        {post.image ? (
          <img 
            src={post.image} 
            alt={post.title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div className="card-header-placeholder"></div>
        )}
      </div>
      <div className="card-body">
        <h3 className="card-title">{post.title}</h3>
        <p className="card-excerpt">{post.excerpt}</p>
        <div className="card-meta">
          <span>{post.author}</span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>
        <Link to={`/post/${post.id}`} className="btn mt-4">Read More</Link>
      </div>
    </div>
  )
}

export default PostCard