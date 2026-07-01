import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import RiderHome from './pages/RiderHome'
import DriverHome from './pages/DriverHome'
import ProtectedRoute from './components/Shared/ProtectedRoute'


function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/register" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/rider-home" element={<ProtectedRoute><RiderHome /></ProtectedRoute>} />
      <Route path="/driver-home" element={<ProtectedRoute><DriverHome /></ProtectedRoute>} />
    </Routes>
    </BrowserRouter>
  )
}

export default App