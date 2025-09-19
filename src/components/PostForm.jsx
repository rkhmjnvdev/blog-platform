import { useState } from 'react'

const PostForm = ({ addPost, initialPost = {} }) => {
  const [formData, setFormData] = useState({
    title: initialPost.title || '',
    excerpt: initialPost.excerpt || '',
    content: initialPost.content || '',
    author: initialPost.author || '',
    image: initialPost.image || '' // Add image field
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          image: reader.result
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addPost(formData)
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      author: '',
      image: '' // Reset image
    })
  }

  return (
    <form onSubmit={handleSubmit} className="py-5">
      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="form-input"
          required
        />
      </div>
      
      <div className="form-group">
        <label className="form-label">Description</label>
        <input
          type="text"
          name="excerpt"
          value={formData.excerpt}
          onChange={handleChange}
          className="form-input"
          required
        />
      </div>
      
      <div className="form-group">
        <label className="form-label">Content</label>
        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          className="form-textarea"
          required
        ></textarea>
      </div>
      
      <div className="form-group">
        <label className="form-label">Author</label>
        <input
          type="text"
          name="author"
          value={formData.author}
          onChange={handleChange}
          className="form-input"
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="form-input"
        />
        {formData.image && (
          <div className="image-preview mt-2">
            <img src={formData.image} alt="Preview" style={{ maxWidth: '100%', height: 'auto', borderRadius: '10px' }} />
          </div>
        )}
      </div>
      
      <button type="submit" className="btn">Create Post</button>
    </form>
  )
}

export default PostForm