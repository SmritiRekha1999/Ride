import { useEffect, useState } from 'react'
import {useSocket} from '../../context/SocketContext'
import DriverMarker from '../Map/DriverMarker'
import './RideInProgress.css'

const RideInProgress = ({rideId, map, onRideCompleted, onDriverLocationUpdate, onStatusChange}) => {
    const socket = useSocket()
    const [driverLocation, setDriverLocation] = useState(null)
    const [status, setStatus] = useState('accepted')
    const [eta, setEta] = useState(null)

    useEffect(() => {
        if (!socket || !rideId) return
        socket.emit('join-ride-room', { rideId })

        const handleDriverLocation = (data) => {
        console.log('[rider] driver-location received:', data)
        const location = { lat: data.lat, lng: data.lng }
        setDriverLocation(location)
        if (data.eta) setEta(data.eta)
        if (onDriverLocationUpdate) {
        onDriverLocationUpdate(location)
        }
      }

        const handleRideStarted = () => {
            console.log('[rider] ride-started received')
            setStatus('started')
            if (onStatusChange) onStatusChange('started')
        }

        const handleRideCompleted = () => {
         console.log('[rider] ride-completed received')
         setStatus('completed')
         setTimeout(() => {
         onRideCompleted()
         }, 2000)
        }

        socket.on('driver-location', handleDriverLocation)
        socket.on('ride-started', handleRideStarted)
        socket.on('ride-completed', handleRideCompleted)

        return () => {
        socket.off('driver-location', handleDriverLocation)
        socket.off('ride-started', handleRideStarted)
        socket.off('ride-completed', handleRideCompleted)
        }
    }, [socket, rideId])

    const statusMessages = {
        accepted: `Driver is on the way${eta ? ` • ${eta} away` : ''}`,
        started: `Ride in progress${eta ? ` • ${eta} remaining` : ''}`,
        completed: 'Ride completed'
    }

    return (
        <>
        {map && driverLocation && (
            <DriverMarker map={map} location={driverLocation} />
        )}
        <div className="ride-progress-banner">
            <p>{statusMessages[status]}</p>
        </div>
        </>
    )
}

export default RideInProgress