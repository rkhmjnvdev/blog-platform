const PostDetail = ({ post }) => {
  if (!post) return <div className="text-center py-5">Post not found</div>

  return (
    <div className="post-detail">
      <div className="post-header">
        <h1 className="post-title">{post.title}</h1>
      </div>
      <div className="post-content">
        <p>{post.content}</p>
      </div>
      <div className="post-meta">
        <span>By {post.author}</span>
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  )
}

export default PostDetail