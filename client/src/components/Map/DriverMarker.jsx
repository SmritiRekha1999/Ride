import { useEffect, useRef } from 'react'

const CAR_ICON_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
  <circle cx="18" cy="18" r="17" fill="#141416" stroke="#00c853" stroke-width="1.5"/>
  <g transform="translate(8, 11)">
    <path d="M2 10l1.5-4.5A2 2 0 0 1 5.4 4h9.2a2 2 0 0 1 1.9 1.5L18 10" stroke="#00c853" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <rect x="0" y="10" width="20" height="6" rx="2" fill="#00c853"/>
    <circle cx="4.5" cy="16.5" r="1.8" fill="#141416" stroke="#00c853" stroke-width="1.2"/>
    <circle cx="15.5" cy="16.5" r="1.8" fill="#141416" stroke="#00c853" stroke-width="1.2"/>
  </g>
</svg>
`

const DriverMarker = ({ map, location, follow = false }) => {
    const markerRef = useRef(null)

    // Effect 1 — create the marker once, when the map is ready.
    useEffect(() => {
        if (!map || !window.google) return

        markerRef.current = new window.google.maps.Marker({
            map,
            icon: {
                url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(CAR_ICON_SVG),
                scaledSize: new window.google.maps.Size(36, 36),
                anchor: new window.google.maps.Point(18, 18)
            }
        })

        return () => {
            if (markerRef.current) {
                markerRef.current.setMap(null)
                markerRef.current = null
            }
        }
    }, [map])

    // Effect 2 — move the marker whenever location updates.
    useEffect(() => {
        if (!markerRef.current || !location) return
        const position = { lat: location.lat, lng: location.lng }
        markerRef.current.setPosition(position)

        if (follow && map) {
            map.panTo(position)
        }
    }, [location])

    return null
}

export default DriverMarker
