import React, { useState } from "react";

function Buy() {
  const [selectedHouse, setSelectedHouse] = useState(null);
  const [formData, setFormData] = useState({ name: "", phone: "", place: "" });
  const [confirmed, setConfirmed] = useState(false);

  const pageStyle = {
    padding: "40px",
    background: "#eef3f8",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "25px",
    width: "80%",
  };

  const cardStyle = {
    background: "white",
    padding: "15px",
    borderRadius: "15px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
    transition: "0.3s",
    cursor: "pointer",
  };

  const imgStyle = {
    width: "100%",
    height: "200px",
    borderRadius: "12px",
    objectFit: "cover",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    background: "#0066ff",
    color: "white",
    border: "none",
    fontSize: "17px",
    borderRadius: "8px",
    cursor: "pointer",
  };

  const formBox = {
    background: "white",
    padding: "25px",
    width: "350px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
    textAlign: "center",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
  };

  const confirmStyle = {
    marginTop: "20px",
    padding: "15px",
    background: "lightgreen",
    borderRadius: "10px",
    fontSize: "18px",
    fontWeight: "bold",
  };

  const houses = [
    { img: "https://images.unsplash.com/photo-1600585155071-3b262a88b85f", title: "Premium Villa", price: "₹55,00,000" },
    { img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914", title: "Modern House", price: "₹38,00,000" },
    { img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be", title: "Stylish Duplex", price: "₹47,50,000" },
    { img: "https://images.unsplash.com/photo-1600585154232-7c1a57a0f83b", title: "Luxury Villa", price: "₹60,20,000" },
    { img: "https://images.unsplash.com/photo-1600047509807-8731f5030df4", title: "3BHK House", price: "₹30,50,000" },
    { img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c", title: "Urban Apartment", price: "₹25,90,000" },
    { img: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4", title: "Cozy Cottage", price: "₹18,20,000" },
    { img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae", title: "Premium Residency", price: "₹42,30,000" },
  ];

  const handleBuy = (house) => {
    setSelectedHouse(house.title);
    setConfirmed(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <div style={pageStyle}>
      <h1 style={{ marginBottom: "25px" }}>🏡 Buy Your Dream Property</h1>

      {/* If a house is selected show form */}
      {selectedHouse ? (
        <div style={formBox}>
          <h2>Booking for: {selectedHouse}</h2>

          {!confirmed ? (
            <form onSubmit={handleSubmit}>
              <input
                style={inputStyle}
                type="text"
                placeholder="Enter your Name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <input
                style={inputStyle}
                type="number"
                placeholder="Enter Phone Number"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />

              <input
                style={inputStyle}
                type="text"
                placeholder="Enter Your Location"
                required
                value={formData.place}
                onChange={(e) =>
                  setFormData({ ...formData, place: e.target.value })
                }
              />

              <button style={buttonStyle} type="submit">
                Confirm Booking
              </button>
            </form>
          ) : (
            <div style={confirmStyle}>✅ Booking Confirmed!</div>
          )}
        </div>
      ) : (
        <>
          {/* House Cards */}
          <div style={gridStyle}>
            {houses.map((house, index) => (
              <div key={index} style={cardStyle}>
                <img src={house.img} alt={house.title} style={imgStyle} />
                <h3>{house.title}</h3>
                <p style={{ color: "green", fontWeight: "bold" }}>{house.price}</p>

                <button style={buttonStyle} onClick={() => handleBuy(house)}>
                  Buy Now
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Buy;
