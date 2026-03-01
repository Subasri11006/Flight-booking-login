import React, { useState } from "react";
import FlightResults from "../components/FlightResults";
import BookingForm from "../components/BookingForm";

const Flights = () => {
  // ✅ Removed Chennai → Dubai flights
  const [flights] = useState([
    { airline: "Emirates", number: "E101", from: "Chennai", to: "Singapore", duration: "4h 30m", price: 420, status: "On Time ✅" },
    { airline: "Indigo", number: "IN202", from: "Delhi", to: "Dubai", duration: "3h 10m", price: 280, status: "On Time ✅" },
    { airline: "SpiceJet", number: "SJ303", from: "Delhi", to: "Singapore", duration: "5h 00m", price: 350, status: "On Time ✅" },
    { airline: "Air India", number: "AI505", from: "Mumbai", to: "Dubai", duration: "3h 45m", price: 400, status: "On Time ✅" },
  ]);

  const [selectedFlight, setSelectedFlight] = useState(null);
  const [savedFlights, setSavedFlights] = useState([]);
  const [filterAirline, setFilterAirline] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");

  const handleBook = (flight) => setSelectedFlight(flight);
  const handleSave = (flight) => setSavedFlights([...savedFlights, flight]);

  // Filtering
  let filteredFlights = flights.filter(f => {
    const airlineMatch = filterAirline ? f.airline === filterAirline : true;
    const fromMatch = fromCity ? f.from === fromCity : true;
    const toMatch = toCity ? f.to === toCity : true;
    return airlineMatch && fromMatch && toMatch;
  });

  // Sorting
  const sortedFlights = [...filteredFlights].sort((a, b) => {
    if (sortOption === "price") return a.price - b.price;
    if (sortOption === "duration") {
      const getMinutes = (d) => {
        const [h, m] = d.split("h").map(x => x.replace("m","").trim());
        return parseInt(h || 0) * 60 + parseInt(m || 0);
      };
      return getMinutes(a.duration) - getMinutes(b.duration);
    }
    return 0;
  });
return (
    <div className="flights-page" style={{ backgroundColor: "#f5d6eb" }}>
      <h2>Available Flights ✈️</h2>

      {/* Route Choice */}
      <div className="route-choice">
        <label>From:</label>
        <select value={fromCity} onChange={(e) => setFromCity(e.target.value)}>
          <option value="">Any</option>
          <option value="Chennai">Chennai</option>
          <option value="Delhi">Delhi</option>
          <option value="Mumbai">Mumbai</option>
        </select>

        <label>To:</label>
        <select value={toCity} onChange={(e) => setToCity(e.target.value)}>
          <option value="">Any</option>
          <option value="Dubai">Dubai</option>
          <option value="Singapore">Singapore</option>
        </select>
      </div>

      {/* Filters */}
      <div className="filters">
        <label>Filter by Airline:</label>
        <select value={filterAirline} onChange={(e) => setFilterAirline(e.target.value)}>
          <option value="">All</option>
          <option value="Emirates">Emirates</option>
          <option value="SpiceJet">SpiceJet</option>
          </select>

        <label>Sort by:</label>
        <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
          <option value="">None</option>
          <option value="price">Cheapest 💵</option>
          <option value="duration">Fastest ⏱️</option>
        </select>
      </div>

      {/* Show flights */}
      {sortedFlights.length > 0 ? (
        <FlightResults flights={sortedFlights} onBook={handleBook} onSave={handleSave} />
      ) : (
        <p>No flights found for this route.</p>
      )}

      {selectedFlight && <BookingForm flight={selectedFlight} />}

      <h3>Saved Flights ❤️</h3>
      {savedFlights.map((f, i) => (
        <p key={i}>{f.airline} - {f.number} ({f.from} → {f.to}) ${f.price} {f.status}</p>
      ))}
    </div>
  );
};

export default Flights;
