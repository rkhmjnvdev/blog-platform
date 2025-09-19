import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">CreativeBlog</Link>
        <nav>
          <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/admin" className="nav-link">Admin</Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header