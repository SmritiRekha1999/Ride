import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Navbar.css'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <span className="navbar-brand">
        <span className="brand-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            <rect x="3" y="11" width="18" height="6" rx="2" fill="currentColor"/>
            <circle cx="7.5" cy="17.5" r="1.8" fill="#141416" stroke="currentColor" strokeWidth="1.4"/>
            <circle cx="16.5" cy="17.5" r="1.8" fill="#141416" stroke="currentColor" strokeWidth="1.4"/>
          </svg>
        </span>
        Ride
      </span>
      <div className="navbar-right">
        {user && <span className="navbar-user">{user.name}</span>}
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar