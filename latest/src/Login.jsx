import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../src/assets/page.avif";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Background Page Style
  const pageStyle = {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  // Login Card (Glass + Dark Glow)
  const boxStyle = {
    width: "380px",
    padding: "35px",
    background: "rgba(0, 0, 0, 0.5)",
    borderRadius: "18px",
    backdropFilter: "blur(12px)",
    boxShadow: "0px 0px 25px rgba(255, 0, 0, 0.5)",
    textAlign: "center",
    color: "white",
  };

  const headingStyle = {
    marginBottom: "25px",
    fontSize: "28px",
    fontWeight: "bold",
    letterSpacing: "1px",
    color: "#ff6b6b",
    textShadow: "0 0 8px rgba(255, 0, 0, 0.7)",
  };

  // Input Styling
  const inputStyle = {
    width: "100%",
    padding: "14px",
    marginBottom: "18px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    fontSize: "16px",
    background: "rgba(255, 255, 255, 0.85)",
  };

  // Button Styling
  const buttonStyle = {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #ff4d4d, #d90000)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
    boxShadow: "0 0 15px rgba(255,0,0,0.5)",
  };

  // Hover Animations
  const buttonHover = (e) => {
    e.target.style.transform = "scale(1.06)";
  };

  const buttonLeave = (e) => {
    e.target.style.transform = "scale(1)";
  };

  // Login Handler
  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Please fill all fields");
      return;
    }

    navigate("/home");
  };

  return (
    <div style={pageStyle}>
      <form style={boxStyle} onSubmit={handleLogin}>
        <h2 style={headingStyle}>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          style={inputStyle}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          style={inputStyle}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={buttonHover}
          onMouseLeave={buttonLeave}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
