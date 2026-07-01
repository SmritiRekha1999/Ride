const BASE_FARE = 30
const RATE_PER_KM = 10

const calculateFare = (distanceInKm) => {
    const fare = BASE_FARE + distanceInKm * RATE_PER_KM
    return Math.round(fare)
}

export default calculateFare