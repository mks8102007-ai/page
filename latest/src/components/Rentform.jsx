import React, { useState } from "react";
import { useParams } from "react-router-dom";

function RentForm() {
  const { id } = useParams(); // house ID
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.email || !form.date) {
      alert("Please fill all required fields");
      return;
    }

    alert("Request Submitted Successfully!");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Rent Request Form (House ID: {id})</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "500px",
          padding: "20px",
          margin: "auto",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 0 15px rgba(0,0,0,0.2)",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="date"
          name="date"
          onChange={handleChange}
          style={styles.input}
        />

        <textarea
          name="message"
          placeholder="Message"
          onChange={handleChange}
          style={{ ...styles.input, height: "80px" }}
        />

        <button type="submit" style={styles.button}>
          Submit Request
        </button>
      </form>
    </div>
  );
}

const styles = {
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "black",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default RentForm;
