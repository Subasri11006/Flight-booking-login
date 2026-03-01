import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear session or bookings if needed
    localStorage.removeItem("bookings");
    navigate("/"); // back to Login page
  };

  return (
    <div className="home-container gradient-bg alt3">
      <h1>🏠 Welcome to Flight Booking System</h1>
      <p>Choose your next action:</p>
      <Link to="/flights"><button>Search Flights ✈️</button></Link>
      <Link to="/booking"><button>My Bookings 📜</button></Link>
      <button onClick={handleLogout}>Logout 🔒</button>
    </div>
  );
};

export default Home;
