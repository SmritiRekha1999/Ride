import { useEffect, useState, useRef } from 'react'
import './MapView.css'

const MapView = ({onMapLoad, center}) => {
    const mapContainerRef = useRef(null)
    const [map, setMap] = useState(null)

    useEffect(() => {
       const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY 

       const loadScript = () => {
        if(window.google) {
            initMap()
            return
        }
        const script = document.createElement('script')
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`
        script.async = true
        script.onload = initMap
        document.head.appendChild(script)
       }
       const initMap = () => {
        const newMap = new window.google.maps.Map(mapContainerRef.current, {
            center: center || {lat: 28.6139, lng: 77.2090},
            zoom: 14,
            disableDefaultUI: true
        })
        setMap(newMap)
        if (onMapLoad) {
            onMapLoad(newMap)
        }
       }
       loadScript()
    }, [])
    return <div className="map-container" ref={mapContainerRef}></div>
}
export default MapView