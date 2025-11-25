import React from "react";

function About() {
  const pageStyle = {
    minHeight: "100vh",
    padding: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #ffe2e2, #ffd6d6)",
  };

  const cardStyle = {
    width: "65%",
    background: "rgba(255, 255, 255, 0.85)",
    backdropFilter: "blur(10px)",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 0 35px rgba(255, 0, 0, 0.25)",
    border: "1px solid rgba(255, 0, 0, 0.2)",
  };

  const headingStyle = {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#d10000",
    textShadow: "0px 0px 6px rgba(255,0,0,0.4)",
    textAlign: "center",
  };

  const subHeadingStyle = {
    fontSize: "20px",
    fontWeight: "600",
    margin: "20px 0 10px 0",
    color: "#444",
  };

  const textStyle = {
    fontSize: "17px",
    lineHeight: "1.7",
    color: "#333",
    marginBottom: "18px",
    textAlign: "justify",
  };

  const highlightBox = {
    background: "rgba(255, 235, 235, 0.8)",
    padding: "20px",
    borderRadius: "12px",
    borderLeft: "5px solid #ff4d4d",
    marginTop: "25px",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>About Us</h2>

        <p style={textStyle}>
          Welcome to our house rental service! Our platform is designed to make
          your search for comfortable homes easy, fast, and enjoyable. We focus
          on clean design, smooth navigation, and a pleasant user experience so
          you can explore without confusion.
        </p>

        <h3 style={subHeadingStyle}>Our Mission</h3>
        <p style={textStyle}>
          We aim to connect people with quality rental homes that suit their
          lifestyle and budget. With a simple interface and clear information,
          we ensure that browsing houses becomes a stress-free experience.
        </p>

        <h3 style={subHeadingStyle}>Why Choose Us?</h3>
        <p style={textStyle}>
          ✔ Simple navigation  
          ✔ Clear details  
          ✔ Professional UI  
          ✔ Smooth and fast experience  
          ✔ Easy rent request system  
        </p>

        <div style={highlightBox}>
          <p style={textStyle}>
            Thank you for choosing our service! We hope you enjoy your
            experience and find the perfect home that fits your needs.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
