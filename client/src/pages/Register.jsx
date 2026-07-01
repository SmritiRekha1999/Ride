import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import api from '../services/api'
import {useAuth} from '../context/AuthContext'
import './Register.css'

const Register = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [role, setRole] = useState('rider')
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const {login} = useAuth()

    const handleSubmit = async (e) => {
       e.preventDefault()
       setError('')

       if(password !== confirmPassword){
        setError('Passwords do not match')
        return
       }
        
       try {
        const response = await api.post('/auth/register', {name, email, password, role})
        const {token, user} = response.data
        login(user, token)

        if(user.role === 'rider'){
            navigate('/rider-home')
        } else {
            navigate('/driver-home')
        }
       } catch (err) {
        setError(err.response?.data?.message || 'Registration failed')
       }
    }

    return (
        <div className="register-container">
            <form className="register-form" onSubmit={handleSubmit}>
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
                <h2>Create your account</h2>
                {error && <p className="error-message">{error}</p>}
                <input type="text" placeholder="Full Name" value={name}
                       onChange={(e) => setName(e.target.value)} required />
                <input type="email" placeholder="Email" value={email}
                       onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password}
                       onChange={(e) => setPassword(e.target.value)} required />
                <input type="password" placeholder="Confirm Password" value={confirmPassword}
                       onChange={(e) => setConfirmPassword(e.target.value)} required /> 
                <div className="role-selector">
                    <div className="role-option">
                        <input type="radio" id="role-rider" name="role" value="rider" checked={role === 'rider'}
                               onChange={(e) => setRole(e.target.value)} />
                        <label htmlFor="role-rider">Rider</label>
                    </div>
                    <div className="role-option">
                        <input type="radio" id="role-driver" name="role" value="driver" checked={role === 'driver'}
                               onChange={(e) => setRole(e.target.value)} />
                        <label htmlFor="role-driver">Driver</label>
                    </div>
                </div>                    
                <button type="submit">Register</button>
                <p className="auth-switch">Already have an account? 
                   <span onClick={() =>navigate('/login')}>Login</span>
                </p>
            </form>
        </div>
    )
}

export default Register