import { useState, useEffect, useRef } from 'react'
import {useAuth} from '../../context/AuthContext'
import {useSocket} from '../../context/SocketContext'
import './DriverDashboard.css'

const DriverDashboard = () => {
    const {user} = useAuth()
    const socket = useSocket()
    const [isOnline, setIsOnline] = useState(false)
    const intervalRef = useRef(null)
    const watchIdRef = useRef(null)

    const goOnline = () => {
        if(!socket || !navigator.geolocation) return

        socket.emit('driver-online', {userId: user.id})

        watchIdRef.current = navigator.geolocation.watchPosition((position) => {
            const lat = position.coords.latitude
            const lng = position.coords.longitude
            
            intervalRef.current = setInterval(() => {
                socket.emit('driver-location-update', {
                    userId: user.id,
                    lat, lng, rideId: null
                })
            }, 3000)
        })

        setIsOnline(true)
    }
    const goOffline = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
        }
        if (watchIdRef.current) {
            navigator.geolocation.clearWatch(watchIdRef.current)
            watchIdRef.current = null
        }
        setIsOnline(false)
    }
    const handleToggle = () => {
        if (isOnline) {
            goOffline()
        } else {
            goOnline()
        }
    }
    useEffect(() => {
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current)
            if (watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current)    
        }
    }, [])

    return (
        <div className="driver-dashboard">
            <p className="driver-name">Welcome, {user?.name}</p>
            <button className={`online-toggle ${isOnline ? 'online' : 'offline'}`}
            onClick={handleToggle}>
                {isOnline ? 'Go Offline' : 'Go Online'}
            </button>
        </div>
    )
}
export default DriverDashboard