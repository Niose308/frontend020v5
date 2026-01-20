import React from "react";

export default function Navbar() {
  const navbarStyle = {
    backgroundColor: "#4caf50",
    color: "#4caf50",
    padding: "10px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  const linkStyle = {
    color: "#4caf50",
    textDecoration: "none",
    marginLeft: "15px",
  };

  return (
    <nav style={navbarStyle}>
      <div>MySite</div>
      <div>
        <a href="/" style={linkStyle}>Home</a>
        <a href="/about" style={linkStyle}>About</a>
        <a href="/contact" style={linkStyle}>Contact</a>
      </div>
    </nav>
    
  );
}
