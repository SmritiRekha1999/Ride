import { useEffect, useRef } from 'react'
import './LocationInput.css'

const LocationInput = ({ placeholder, onPlaceSelect }) => {
  const inputRef = useRef(null)

  useEffect(() => {
    const initAutocomplete = () => {
      if (!inputRef.current || !window.google) return

      const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, {
        fields: ['formatted_address', 'geometry']
      })

      autocomplete.addListener('place_changed', () => {
        const place = autocomplete.getPlace()
        if (!place.geometry) return

        const address = place.formatted_address
        const coordinates = [
          place.geometry.location.lng(),
          place.geometry.location.lat()
        ]

        onPlaceSelect({ address, coordinates })
      })
    }

    if (window.google) {
      initAutocomplete()
    } else {
      const interval = setInterval(() => {
        if (window.google) {
          clearInterval(interval)
          initAutocomplete()
        }
      }, 100)
      return () => clearInterval(interval)
    }
  }, [])

  return (
    <input
      ref={inputRef}
      type="text"
      placeholder={placeholder}
      className="location-input"
    />
  )
}

export default LocationInput