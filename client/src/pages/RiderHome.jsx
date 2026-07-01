import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import useGeolocation from '../hooks/useGeolocation'
import MapView from '../components/Map/MapView'
import RouteDrawer from '../components/Map/RouteDrawer'
import BookingPanel from '../components/Rider/BookingPanel'
import FindingDriver from '../components/Rider/FindingDriver'
import RideInProgress from '../components/Rider/RideInProgress'
import Navbar from '../components/Shared/Navbar'
import calculateFare from '../utils/fareCalculator'
import RideCompleted from '../components/Rider/RideCompleted'
import './RiderHome.css'

const RiderHome = () => {
  const { user } = useAuth()
  const { location } = useGeolocation()

  const [map, setMap] = useState(null)
  const [pickup, setPickup] = useState(null)
  const [drop, setDrop] = useState(null)
  const [distance, setDistance] = useState(null)
  const [fare, setFare] = useState(null)
  const [stage, setStage] = useState('booking')
  const [activeRideId, setActiveRideId] = useState(null)
  const [driverLocation, setDriverLocation] = useState(null)
  const [rideStatus, setRideStatus] = useState('accepted')

  const handleDistanceCalculated = (distanceInKm) => {
    setDistance(distanceInKm)
    setFare(calculateFare(distanceInKm))
  }

  const handleRideBooked = (ride) => {
    setActiveRideId(ride._id)
    setStage('finding')
  }
  const handleDriverLocationUpdate = (location) => {
    setDriverLocation(location)
  }

  const handleRideStatusChange = (status) => {
    setRideStatus(status)
  }

  const handleDriverAccepted = () => {
    console.log('handleDriverAccepted called, switching to in-progress')
    setStage('in-progress')
  }

  const handleRideCompleted = () => {
    setStage('completed')
  }

  const handleNewRide = () => {
    setStage('booking')
    setActiveRideId(null)
    setPickup(null)
    setDrop(null)
    setDistance(null)
    setFare(null)
    setDriverLocation(null)
    setRideStatus('accepted')
  }

  return (
    <div className="rider-home">
      <Navbar />
      <MapView
        onMapLoad={(loadedMap) => setMap(loadedMap)}
        center={location}
      />

      {map && pickup && drop && (
      <RouteDrawer
       map={map}
       pickup={pickup}
       drop={drop}
       driverLocation={driverLocation}
       rideStatus={rideStatus}
       onDistanceCalculated={handleDistanceCalculated}/>
       )}

      {stage === 'booking' && (
        <BookingPanel
          onPickupSelect={setPickup}
          onDropSelect={setDrop}
          pickup={pickup}
          drop={drop}
          fare={fare}
          onRideBooked={handleRideBooked}
        />
      )}

      {stage === 'finding' && (
        <FindingDriver
          rideId={activeRideId}
          onDriverAccepted={handleDriverAccepted}
        />
      )}

      {stage === 'in-progress' && (
      <RideInProgress
       rideId={activeRideId}
       map={map}
       onRideCompleted={handleRideCompleted}
       onDriverLocationUpdate={handleDriverLocationUpdate}
       onStatusChange={handleRideStatusChange}/>
       )}

      {stage === 'completed' && (
        <RideCompleted
          pickup={pickup}
          drop={drop}
          fare={fare}
          onNewRide={handleNewRide}
        />
      )}
    </div>
  )
}

export default RiderHome

