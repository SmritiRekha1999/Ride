import { useState } from 'react'
import {useSocket} from '../../context/SocketContext'
import {useAuth} from '../../context/AuthContext'
import useSocketEvent from '../../hooks/useSocket'
import './RideRequest.css'

const RideRequest = ({onRideAccepted}) => {
    const socket = useSocket()
    const {user} = useAuth()
    const [request, setRequest] = useState(null)

    const handleNewRequest = (data) => {
        setRequest(data)
    }
    useSocketEvent('new-ride-request', handleNewRequest)

    const handleAccept = () => {
    socket.emit('accept-ride', {
      rideId: request.rideId,
      driverId: user.id
    })
    onRideAccepted(request.rideId, request.pickup, request.drop)
    setRequest(null)
  }

    const handleDecline = () => {
        setRequest(null)
    }

    if (!request) return

    return (
        <div className="ride-request-overlay">
            <div className="ride-request-card">
                <div className="request-header">
                    <span className="request-badge">New Ride</span>
                    <h3>Ride Request</h3>
                </div>

                <div className="trip-route">
                    <div className="trip-route-line">
                        <span className="trip-dot pickup-dot"></span>
                        <span className="trip-connector"></span>
                        <span className="trip-dot drop-dot"></span>
                    </div>
                    <div className="trip-route-labels">
                        <div className="trip-stop">
                            <span className="trip-stop-label">Pickup</span>
                            <span className="trip-stop-address">{request.pickup.address}</span>
                        </div>
                        <div className="trip-stop">
                            <span className="trip-stop-label">Drop</span>
                            <span className="trip-stop-address">{request.drop.address}</span>
                        </div>
                    </div>
                </div>

                <div className="request-fare-row">
                    <span className="fare-label">Estimated Fare</span>
                    <span className="request-fare">₹{request.fare}</span>
                </div>

                <div className="request-actions">
                    <button className="decline-btn" onClick={handleDecline}>Decline</button>
                    <button className="accept-btn" onClick={handleAccept}>Accept</button>
                </div>
            </div>
        </div>
    )
}
export default RideRequest