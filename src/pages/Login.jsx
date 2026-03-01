import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/global.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "subi" && password === "1234") {
      navigate("/home");
    } else {
      alert("❌ Invalid credentials");
    }
  };

  return (
    <div className="login-container gradient-bg alt1">
      <h2>🔐 Flight Booking Login</h2>
      <form onSubmit={handleLogin}>
        <label>Username</label>
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <button type="submit">Login 🚀</button>
      </form>
    </div>
  );
};

export default Login;
