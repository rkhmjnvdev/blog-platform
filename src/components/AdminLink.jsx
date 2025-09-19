import { useState } from 'react'
import { Link } from 'react-router-dom'

const AdminLink = () => {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div 
      className="admin-link-container"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <div className={`admin-link ${isVisible ? 'visible' : ''}`}>
        <Link to="/admin-login">Admin Login</Link>
      </div>
    </div>
  )
}

export default AdminLink