import React, { useState } from "react";

function Rent() {
  const [showForm, setShowForm] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const houses = [
    { id: 1, image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg", name: "Luxury Villa", price: "₹25,000 / month", location: "Chennai" },
    { id: 2, image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg", name: "Modern Apartment", price: "₹18,000 / month", location: "Coimbatore" },
    { id: 3, image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg", name: "Family House", price: "₹15,000 / month", location: "Madurai" },
    { id: 4, image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg", name: "Budget Home", price: "₹10,000 / month", location: "Trichy" },

    // Extra 4
    { id: 5, image: "https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg", name: "Coastal Villa", price: "₹30,000 / month", location: "Pondicherry" },
    { id: 6, image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg", name: "Premium Flat", price: "₹22,000 / month", location: "Bangalore" },
    { id: 7, image: "https://images.pexels.com/photos/32870/pexels-photo.jpg", name: "Independent House", price: "₹14,000 / month", location: "Salem" },
    { id: 8, image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg", name: "Mini Studio Home", price: "₹8,500 / month", location: "Erode" }
  ];

  const handleRentClick = (house) => {
    setSelectedHouse(house);
    setShowForm(true);
    setIsConfirmed(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsConfirmed(true);
    setTimeout(() => {
      setShowForm(false);
    }, 1500);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Available Houses for Rent
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px"
        }}
      >
        {houses.map((house) => (
          <div
            key={house.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
            }}
          >
            <img
              src={house.image}
              alt={house.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />

            <h2>{house.name}</h2>
            <p><strong>Price:</strong> {house.price}</p>
            <p><strong>Location:</strong> {house.location}</p>

            <button
              onClick={() => handleRentClick(house)}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "10px",
                border: "none",
                background: "black",
                color: "white",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Rent Now
            </button>
          </div>
        ))}
      </div>

      {/* Popup Form */}
      {showForm && (
        <div
          style={{
            position: "fixed",
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <div
            style={{
              background: "white",
              padding: "25px",
              width: "350px",
              borderRadius: "10px"
            }}
          >
            <h2 style={{ textAlign: "center" }}>
              Rent: {selectedHouse?.name}
            </h2>

            {isConfirmed ? (
              <h3 style={{ textAlign: "center", color: "green" }}>
                ✔ Booking Confirmed!
              </h3>
            ) : (
              <form onSubmit={handleSubmit}>
                <label>Full Name:</label>
                <input
                  type="text"
                  required
                  style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
                />

                <label>Phone Number:</label>
                <input
                  type="number"
                  required
                  style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
                />

                <label>Move-in Date:</label>
                <input
                  type="date"
                  required
                  style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
                />

                <button
                  type="submit"
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: "green",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Confirm Booking
                </button>
              </form>
            )}

            <button
              onClick={() => setShowForm(false)}
              style={{
                width: "100%",
                marginTop: "10px",
                padding: "10px",
                background: "red",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Rent;
