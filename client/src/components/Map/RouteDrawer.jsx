import { useEffect, useRef } from 'react'

const RouteDrawer = ({ map, pickup, drop, driverLocation, rideStatus, onDistanceCalculated }) => {
  const rendererRef = useRef(null)

  useEffect(() => {
    if (!map || !pickup || !drop || !window.google) return

    if (rendererRef.current) {
      rendererRef.current.setMap(null)
    }

    const directionsService = new window.google.maps.DirectionsService()
    const directionsRenderer = new window.google.maps.DirectionsRenderer()
    directionsRenderer.setMap(map)
    rendererRef.current = directionsRenderer

    const origin = driverLocation
      ? { lat: driverLocation.lat, lng: driverLocation.lng }
      : { lat: pickup.coordinates[1], lng: pickup.coordinates[0] }

    // No driverLocation yet = booking-screen preview, always pickup -> drop.
    // Once a ride exists: pre-"started" the driver is heading to pickup,
    // post-"started" the driver is heading to drop.
    let destination
    if (!driverLocation) {
      destination = { lat: drop.coordinates[1], lng: drop.coordinates[0] }
    } else if (rideStatus === 'started') {
      destination = { lat: drop.coordinates[1], lng: drop.coordinates[0] }
    } else {
      destination = { lat: pickup.coordinates[1], lng: pickup.coordinates[0] }
    }

    directionsService.route(
      {
        origin,
        destination,
        travelMode: window.google.maps.TravelMode.DRIVING
      },
      (result, status) => {
        if (status === 'OK') {
          directionsRenderer.setDirections(result)

          // Only feed distance back up during booking (before a driver
          // location exists). Once the ride is underway, don't let the
          // shrinking route silently overwrite the agreed fare.
          if (!driverLocation) {
            const distanceInMeters = result.routes[0].legs[0].distance.value
            const distanceInKm = distanceInMeters / 1000
            onDistanceCalculated(distanceInKm)
          }
        }
      }
    )

    return () => {
      if (rendererRef.current) {
        rendererRef.current.setMap(null)
      }
    }
  }, [map, pickup, drop, driverLocation, rideStatus])

  return null
}

export default RouteDrawer