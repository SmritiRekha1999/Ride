import { useState } from 'react'
import LocationInput from '../Map/LocationInput'
import api from '../../services/api'
import {useSocket} from '../../context/SocketContext'
import './BookingPanel.css'

const BookingPanel = ({onPickupSelect, onDropSelect, pickup, drop, fare, onRideBooked}) => {
    const socket = useSocket()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleBookRide = async () => {
    setError('')
    setLoading(true)

    try {
      const response = await api.post('/rides', { pickup, drop, fare })
      const ride = response.data.ride

      socket.emit('join-ride-room', { rideId: ride._id })

      socket.emit('ride-requested', {
        rideId: ride._id,
        driverId: ride.driver,
        pickup: ride.pickup,
        drop: ride.drop,
        fare: ride.fare
      })

      onRideBooked(ride)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not book ride')
    } finally {
      setLoading(false)
    }
  }
    
    return (
        <div className="booking-panel">
            <span className="panel-handle"></span>

            <div className="trip-input-group">
                <div className="trip-route-line">
                    <span className="trip-dot pickup-dot"></span>
                    <span className="trip-connector"></span>
                    <span className="trip-dot drop-dot"></span>
                </div>
                <div className="trip-inputs">
                    <LocationInput placeholder="Pickup location" onPlaceSelect={onPickupSelect} />
                    <LocationInput placeholder="Drop location" onPlaceSelect={onDropSelect} />
                </div>
            </div>

            {fare && (
                <div className="fare-display">
                    <span>Estimated Fare</span>
                    <span className="fare-amount">₹{fare}</span>
                </div>
            )}

            {error && <p className="error-message">{error}</p>}

            <button className="book-ride-btn" onClick={handleBookRide}
                    disabled={!pickup || !drop || !fare || loading} >
            {loading ? 'Booking..' : 'Book Ride'}
            </button>

        </div>
    )
}
export default BookingPanel