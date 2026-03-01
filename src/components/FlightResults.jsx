import React from "react";
import "../styles/flight.css";

const FlightResults = ({ flights, onBook, onSave }) => {
  return (
    <div className="flight-results">
      {flights.map((flight, index) => (
        <div key={index} className="flight-card">
          <h2 className="flight-name">✈️ {flight.airline} - {flight.number}</h2>
          <p>{flight.from} → {flight.to}</p>
          <p>Duration: {flight.duration}</p>
          <p>Price: ${flight.price}</p>
          <button onClick={() => onBook(flight)} className="book-btn">Book Now 🛫</button>
          <button onClick={() => onSave(flight)} className="save-btn">Save ❤️</button>
        </div>
      ))}
    </div>
  );
};

export default FlightResults;
