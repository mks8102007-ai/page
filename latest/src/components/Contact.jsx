import React, { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
    background: "linear-gradient(135deg, #d0e8ff, #f9fbff)",
  };

  const cardStyle = {
    width: "450px",
    padding: "35px",
    borderRadius: "20px",
    background: "rgba(255, 255, 255, 0.9)",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
    backdropFilter: "blur(8px)",
  };

  const headingStyle = {
    fontSize: "30px",
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "bold",
    color: "#1f3c88",
  };

  const labelStyle = {
    fontSize: "14px",
    fontWeight: "600",
    color: "#333",
    marginBottom: "5px",
    display: "block",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #b7c3d0",
    marginBottom: "15px",
    fontSize: "15px",
    outline: "none",
    transition: "0.3s",
  };

  const textareaStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #b7c3d0",
    minHeight: "120px",
    fontSize: "15px",
    outline: "none",
    transition: "0.3s",
    resize: "none",
    marginBottom: "15px",
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #1f3c88, #4b79cf)",
    color: "white",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(31,60,136,0.4)",
    transition: "0.3s",
  };

  const successBox = {
    background: "#e2f7e2",
    padding: "25px",
    borderRadius: "12px",
    textAlign: "center",
    fontSize: "20px",
    color: "#2a7a2a",
    fontWeight: "bold",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        {!submitted ? (
          <>
            <h2 style={headingStyle}>📩 Contact Us</h2>

            <form onSubmit={handleSubmit}>
              <label style={labelStyle}>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                style={inputStyle}
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <label style={labelStyle}>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                style={inputStyle}
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />

              <label style={labelStyle}>Your Message</label>
              <textarea
                placeholder="Write your message here..."
                style={textareaStyle}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              ></textarea>

              <button type="submit" style={buttonStyle}>
                Send Message
              </button>
            </form>
          </>
        ) : (
          <div style={successBox}>Message Sent Successfully ✔</div>
        )}
      </div>
    </div>
  );
}

export default Contact;
