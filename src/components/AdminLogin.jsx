import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AdminLogin = () => {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // Set your admin password here
  const ADMIN_PASSWORD = 'nezz0'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      // Save login state in localStorage
      localStorage.setItem('isAdminLoggedIn', 'true')
      navigate('/admin')
    } else {
      setError('Incorrect password')
    }
  }

  return (
    <div className="container py-5">
      <div className="admin-login-container">
        <h1 className="admin-login-title">Admin Login</h1>
        <p className="admin-login-subtitle">Enter password to access admin panel</p>
        
        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              placeholder="Enter admin password"
              required
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="btn">Login</button>
        </form>
      </div>
    </div>
  )
}

export default AdminLogin