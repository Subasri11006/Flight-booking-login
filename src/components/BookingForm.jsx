import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/flight.css";

const BookingForm = ({ flight }) => {
  const [passengerCount, setPassengerCount] = useState(1);
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save booking history
    const history = JSON.parse(localStorage.getItem("bookings")) || [];
    history.push(flight);
    localStorage.setItem("bookings", JSON.stringify(history));

    // Show popup first
    setShowPopup(true);

    // Redirect after 2 seconds
    setTimeout(() => {
      navigate("/booking");
    }, 2000);
  };

  return (
    <div className="booking-form gradient-bg">
      <h3>Complete Your Booking 🛬</h3>
      <p><strong>{flight.airline} - {flight.number}</strong></p>
      <p>{flight.from} → {flight.to}</p>
      <p>Price: ${flight.price}</p>

      <form onSubmit={handleSubmit}>
        <label>First Name *</label>
        <input type="text" required />

        <label>Last Name *</label>
        <input type="text" required />

        <label>Email *</label>
        <input type="email" required />

        <label>Phone Number *</label>
        <input type="tel" required />

        <label>Passengers 👥</label>
        <input 
          type="number" 
          min="1" 
          value={passengerCount} 
          onChange={(e) => setPassengerCount(Number(e.target.value))}
        />

        {Array.from({ length: passengerCount }).map((_, i) => (
          <div key={i} className="passenger-details">
            <label>Passenger {i+1} Name</label>
            <input type="text" required />
            <label>Seat Preference</label>
            <select>
              <option>No Preference</option>
              <option>Window 🪟</option>
              <option>Aisle 🚶</option>
            </select>
          </div>
        ))}

        <button type="submit" className="confirm-btn">Confirm Booking ✅</button>
      </form>

      {showPopup && (
        <div className="popup">
          <h2>🎉 Booking Confirmed!</h2>
          <p>Redirecting to My Bookings...</p>
        </div>
      )}
    </div>
  );
};

export default BookingForm;