import { useEffect } from 'react'
import {useSocket} from '../../context/SocketContext'
import './FindingDriver.css'

const FindingDriver = ({rideId, onDriverAccepted}) => {
    const socket = useSocket()

    useEffect(() => {
        if(!socket || !rideId) return 

        socket.emit('join-ride-room', {rideId})
        console.log('FindingDriver joined room:', rideId)

        const handleRideAccepted = (data) => {
            console.log('ride-accepted received in FindingDriver:', data)
            onDriverAccepted(data)
        }

        socket.on('ride-accepted', handleRideAccepted)

        return () => {
            socket.off('ride-accepted', handleRideAccepted)
        }
    }, [socket, rideId])

    return (
        <div className="finding-driver">
            <div className="spinner"></div>
            <p>Finding a driver for you...</p>
        </div>
    )
}
export default FindingDriver