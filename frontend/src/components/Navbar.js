import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div
      style={{
        padding: "15px 40px",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e6e6e6",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <Link
        to="/"
        style={{
          fontSize: "22px",
          fontWeight: "bold",
          textDecoration: "none",
          color: "#111",
        }}
      >
        Product Showcase
      </Link>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ textDecoration: "none", color: "#555" }}>
          Home
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
