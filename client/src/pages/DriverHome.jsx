import { useState } from 'react'
import MapView from '../components/Map/MapView'
import DriverDashboard from '../components/Driver/DriverDashboard'
import RideRequest from '../components/Driver/RideRequest'
import ActiveRide from '../components/Driver/ActiveRide'
import Navbar from '../components/Shared/Navbar'
import useGeolocation from '../hooks/useGeolocation'
import './DriverHome.css'

const DriverHome = () => {
  const { location } = useGeolocation()
  const [map, setMap] = useState(null)
  const [stage, setStage] = useState('waiting')
  const [activeRideId, setActiveRideId] = useState(null)
  const [activePickup, setActivePickup] = useState(null)
  const [activeDrop, setActiveDrop] = useState(null)

  const handleRideAccepted = (rideId, pickup, drop) => {
    setActiveRideId(rideId)
    setActivePickup(pickup)
    setActiveDrop(drop)
    setStage('active')
  }

  const handleRideEnded = () => {
    setActiveRideId(null)
    setStage('waiting')
  }

  return (
    <div className="driver-home">
      <Navbar />
      <MapView
        onMapLoad={(loadedMap) => setMap(loadedMap)}
        center={location}
      />

      <RideRequest onRideAccepted={handleRideAccepted} />

      {stage === 'waiting' && (
        <DriverDashboard />
      )}

      {stage === 'active' && (
        <ActiveRide
          rideId={activeRideId}
          map={map}
          pickup={activePickup}
          drop={activeDrop}
          onRideEnded={handleRideEnded}
        />
      )}
    </div>
  )
}

export default DriverHome