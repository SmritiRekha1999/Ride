import { useEffect, useRef, useState } from 'react'
import { useSocket } from '../../context/SocketContext'
import api from '../../services/api'
import DriverMarker from '../Map/DriverMarker'
import RideCompleted from './RideCompleted'
import './ActiveRide.css'

const ActiveRide = ({ rideId, map, pickup, drop, onRideEnded }) => {
  const socket = useSocket()
  const intervalRef = useRef(null)
  const hasStartedRef = useRef(false) // guards against StrictMode double-invoke
  const [rideStatus, setRideStatus] = useState('accepted')
  const [showCompleted, setShowCompleted] = useState(false)
  const [eta, setEta] = useState(null)
  const [selfLocation, setSelfLocation] = useState(null)
  const routePointsRef = useRef([])
  const currentPointRef = useRef(0)

  useEffect(() => {
    if (!socket || !rideId) return
    socket.emit('join-ride-room', { rideId })

    if (!hasStartedRef.current) {
      hasStartedRef.current = true
      startPreRideSimulation()
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [socket, rideId])

  const startPreRideSimulation = () => {
    if (!pickup) return

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const startLat = position.coords.latitude
        const startLng = position.coords.longitude
        const endLat = pickup.coordinates[1]
        const endLng = pickup.coordinates[0]
        const steps = 15
        let current = 0

        console.log('[pre-ride] simulation starting', { startLat, startLng, endLat, endLng })

        intervalRef.current = setInterval(() => {
          if (current >= steps) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
            return
          }

          const lat = startLat + (endLat - startLat) * (current / steps)
          const lng = startLng + (endLng - startLng) * (current / steps)
          const remaining = steps - current
          const etaText = `${Math.ceil(remaining * 2 / 60)} min`

          console.log('[pre-ride] emitting driver-location-update', { lat, lng, rideId, eta: etaText })

          socket.emit('driver-location-update', { userId: null, lat, lng, rideId, eta: etaText })
          setSelfLocation({ lat, lng })
          setEta(etaText)
          current++
        }, 2000)
      },
      (error) => {
        console.log('[pre-ride] geolocation failed:', error.message)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const startFallbackSimulation = () => {
    if (!pickup || !drop) return

    const startLat = pickup.coordinates[1]
    const startLng = pickup.coordinates[0]
    const endLat = drop.coordinates[1]
    const endLng = drop.coordinates[0]
    const steps = 20
    let current = 0

    console.log('[started] Directions API failed — using fallback linear simulation')

    intervalRef.current = setInterval(() => {
      if (current >= steps) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
        return
      }
      const lat = startLat + (endLat - startLat) * (current / steps)
      const lng = startLng + (endLng - startLng) * (current / steps)
      const remaining = steps - current
      const etaText = `${Math.ceil(remaining * 6 / 60)} min`

      console.log('[started-fallback] emitting driver-location-update', { lat, lng, rideId, eta: etaText })

      socket.emit('driver-location-update', { userId: null, lat, lng, rideId, eta: etaText })
      setSelfLocation({ lat, lng })
      setEta(etaText)
      current++
    }, 2000)
  }

  const getRoutePoints = () => {
    if (!window.google || !pickup || !drop) return

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    const origin = new window.google.maps.LatLng(pickup.coordinates[1], pickup.coordinates[0])
    const destination = new window.google.maps.LatLng(drop.coordinates[1], drop.coordinates[0])

    const directionsService = new window.google.maps.DirectionsService()
    directionsService.route(
      { origin, destination, travelMode: window.google.maps.TravelMode.DRIVING },
      (result, status) => {
        if (status === 'OK') {
          const path = result.routes[0].overview_path
          console.log('[started] directions succeeded, path length:', path.length)
          routePointsRef.current = path
          const durationText = result.routes[0].legs[0].duration.text
          setEta(durationText)
          startSimulation()
        } else {
          console.log('[started] Directions failed:', status)
          startFallbackSimulation()
        }
      }
    )
  }

  const startSimulation = () => {
    currentPointRef.current = 0

    intervalRef.current = setInterval(() => {
      const points = routePointsRef.current
      if (currentPointRef.current >= points.length) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
        return
      }

      const point = points[currentPointRef.current]
      const lat = point.lat()
      const lng = point.lng()
      const remaining = points.length - currentPointRef.current
      const etaMinutes = Math.ceil((remaining * 2) / 60)
      const etaText = etaMinutes > 0 ? `${etaMinutes} min` : eta

      console.log('[started] emitting driver-location-update', {
        lat, lng, rideId, eta: etaText,
        pointIndex: currentPointRef.current,
        totalPoints: points.length
      })

      socket.emit('driver-location-update', { userId: null, lat, lng, rideId, eta: etaText })
      setSelfLocation({ lat, lng })
      if (etaMinutes > 0) setEta(etaText)

      currentPointRef.current += 1
    }, 2000)
  }

  const handleStartRide = async () => {
    try {
      await api.put(`/rides/${rideId}/start`)
      setRideStatus('started')
      getRoutePoints()
    } catch (error) {
      console.log(error.message)
    }
  }

  const handleCompleteRide = async () => {
    try {
      await api.put(`/rides/${rideId}/complete`)
      setRideStatus('completed')
      clearInterval(intervalRef.current)
      intervalRef.current = null
      setShowCompleted(true)
    } catch (error) {
      console.log(error.message)
    }
  }

  const handleNextRide = () => {
    setShowCompleted(false)
    onRideEnded()
  }

  return (
    <>
      {map && selfLocation && (
        <DriverMarker map={map} location={selfLocation} follow={true} />
      )}

      <div className="active-ride">
        <p className="ride-status-text">
          {rideStatus === 'accepted' && `Driver heading to pickup${eta ? ` • ${eta} away` : ''}`}
          {rideStatus === 'started' && `Ride in progress${eta ? ` • ${eta} remaining` : ''}`}
          {rideStatus === 'completed' && 'Ride completed'}
        </p>

        {rideStatus === 'accepted' && (
          <button className="ride-action-btn start-btn" onClick={handleStartRide}>
            Start Ride
          </button>
        )}

        {rideStatus === 'started' && (
          <button className="ride-action-btn complete-btn" onClick={handleCompleteRide}>
            Complete Ride
          </button>
        )}

        {showCompleted && <RideCompleted onNewRide={handleNextRide} />}
      </div>
    </>
  )
}

export default ActiveRide
