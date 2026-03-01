import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Booking = () => {
  const [history, setHistory] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookings")) || [];
    setHistory(data);
  }, []);

  const cancelBooking = (index) => {
    const updated = history.filter((_, i) => i !== index);
    setHistory(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
  };

  const viewTicket = (flight) => {
    setSelectedTicket(flight); // show popup instead of alert
  };

  const handleLogout = () => {
    localStorage.removeItem("bookings");
    navigate("/"); // back to Login page
  };

  return (
    <div className="booking-history gradient-bg alt2">
      <h2>My Bookings 📜</h2>
      {history.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        history.map((f, i) => (
          <div key={i} className="booking-entry">
            <p>🎫 {f.airline} - {f.number} ({f.from} → {f.to})</p>
            <button onClick={() => cancelBooking(i)}>Cancel ❌</button>
            <button onClick={() => viewTicket(f)}>View Ticket 🎟️</button>
          </div>
        ))
      )}

      {/* Ticket Popup */}
      {selectedTicket && (
        <div className="popup">
          <h2>🎟️ Flight Ticket</h2>
          <p><strong>{selectedTicket.airline} - {selectedTicket.number}</strong></p>
          <p>{selectedTicket.from} → {selectedTicket.to}</p>
          <p>Price: ${selectedTicket.price}</p>
          <p>Status: {selectedTicket.status || "Confirmed ✅"}</p>
          <button onClick={() => setSelectedTicket(null)}>Close ❌</button>
        </div>
      )}

      {/* Logout Button */}
      <button onClick={handleLogout} className="logout-btn">Logout 🔒</button>
    </div>
  );
};

export default Booking;
