import './RideCompleted.css'

const RideCompleted = ({ onNewRide }) => {
  return (
    <div className="driver-completed-overlay">
      <div className="driver-completed-card">
        <div className="completed-icon">
          <span className="checkmark">✓</span>
        </div>
        <h2>Ride Completed</h2>
        <p className="completed-message">Great job! You've successfully completed this ride.</p>
        <button className="next-ride-btn" onClick={onNewRide}>
          Ready for Next Ride
        </button>
      </div>
    </div>
  )
}

export default RideCompleted