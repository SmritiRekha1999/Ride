import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import api from '../services/api'
import {useAuth} from '../context/AuthContext'
import './Login.css'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const {login} = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        try{
            const response = await api.post('/auth/login', {email, password})
            const {token, user} = response.data
            login(user, token)

            if(user.role === 'rider'){
                navigate('/rider-home')
            } else {
                navigate('/driver-home')
            }
        } catch(err) {
            setError(err.response?.data?.message || 'Login failed')
        }
    }

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <div className="auth-brand">
                    <span className="brand-icon">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                            <rect x="3" y="11" width="18" height="6" rx="2" fill="currentColor"/>
                            <circle cx="7.5" cy="17.5" r="1.8" fill="#141416" stroke="currentColor" strokeWidth="1.4"/>
                            <circle cx="16.5" cy="17.5" r="1.8" fill="#141416" stroke="currentColor" strokeWidth="1.4"/>
                        </svg>
                    </span>
                    <span className="brand-name">Ride</span>
                </div>
                <h2>Welcome back</h2>
                {error && <p className="error-message">{error}</p>}
                <input type="email" placeholder="Email" value={email}
                       onChange={(e) =>setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password}
                       onChange={(e) =>setPassword(e.target.value)} required />  
                <button type="submit">Login</button>  
                <p className="auth-switch">Don't have an account? 
                   <span onClick={() => navigate('/register')}>Register</span>
                </p>          
            </form>
        </div>
    )
}

export default Login
