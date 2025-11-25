import React from "react";
import { FaHome, FaUser, FaPhone, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

function Home() {
  const pageStyle = {
    minHeight: "100vh",
    padding: "40px",
    background: "linear-gradient(135deg, #dfe9f3, #ffffff)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  const cardStyle = {
    width: "90%",
    maxWidth: "950px",
    background: "rgba(255, 255, 255, 0.85)",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
    backdropFilter: "blur(6px)",
  };

  const headerStyle = {
    fontSize: "32px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "10px",
    color: "#333",
  };

  const subtitleStyle = {
    textAlign: "center",
    fontSize: "17px",
    color: "#555",
    marginBottom: "30px",
  };

  const boxRow = {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "25px",
  };

  const smallBox = {
    padding: "30px",
    borderRadius: "16px",
    background: "white",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
    cursor: "pointer",
    transition: "0.3s",
  };

  const iconStyle = {
    marginBottom: "12px",
    color: "#333",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>

        <h2 style={headerStyle}>🏡 Welcome to Travel & Home Finder</h2>
        <p style={subtitleStyle}>
          Find your perfect home, explore rental & buying options, and connect with us for support.
        </p>

        <div style={boxRow}>

          {/* Rent */}
          <Link to="/rent" style={{ textDecoration: "none", color: "black" }}>
            <div
              style={smallBox}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <FaHome size={40} style={iconStyle} />
              <h3>House for Rent</h3>
              <p style={{ color: "#777", marginTop: "5px" }}>View all available houses</p>
            </div>
          </Link>

          {/* Buy */}
          <Link to="/buy" style={{ textDecoration: "none", color: "black" }}>
            <div
              style={smallBox}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <FaShoppingCart size={40} style={iconStyle} />
              <h3>Buy House</h3>
              <p style={{ color: "#777", marginTop: "5px" }}>Explore properties for sale</p>
            </div>
          </Link>

          {/* About */}
          <Link to="/about" style={{ textDecoration: "none", color: "black" }}>
            <div
              style={smallBox}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <FaUser size={40} style={iconStyle} />
              <h3>About Us</h3>
              <p style={{ color: "#777", marginTop: "5px" }}>Know our mission & services</p>
            </div>
          </Link>

          {/* Contact */}
          <Link to="/contact" style={{ textDecoration: "none", color: "black" }}>
            <div
              style={smallBox}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <FaPhone size={40} style={iconStyle} />
              <h3>Contact</h3>
              <p style={{ color: "#777", marginTop: "5px" }}>Get in touch with us</p>
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Home;