import './RideCompleted.css'

const RideCompleted = ({ pickup, drop, fare, onNewRide }) => {
  return (
    <div className="ride-completed-overlay">
      <div className="ride-completed-card">
        <div className="completed-icon">
          <span className="checkmark">✓</span>
        </div>
        <h2>Ride Completed</h2>
        <p className="completed-subtext">Hope you enjoyed the trip</p>

        <div className="trip-route">
          <div className="trip-route-line">
            <span className="trip-dot pickup-dot"></span>
            <span className="trip-connector"></span>
            <span className="trip-dot drop-dot"></span>
          </div>
          <div className="trip-route-labels">
            <div className="trip-stop">
              <span className="trip-stop-label">From</span>
              <span className="trip-stop-address">{pickup?.address}</span>
            </div>
            <div className="trip-stop">
              <span className="trip-stop-label">To</span>
              <span className="trip-stop-address">{drop?.address}</span>
            </div>
          </div>
        </div>

        <div className="fare-paid-row">
          <span className="fare-label">Fare Paid</span>
          <span className="fare-value">₹{fare}</span>
        </div>

        <button className="new-ride-btn" onClick={onNewRide}>
          Book New Ride
        </button>
      </div>
    </div>
  )
}

export default RideCompleted