import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div
      style={{
        border: "1px solid #e5e5e5",
        borderRadius: "10px",
        padding: "16px",
        backgroundColor: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.05)";
      }}
    >

      <img
        src={product.image_url}
        alt={product.name}
        onError={(e) =>
          (e.target.src = "https://placehold.co/300x200?text=No+Image")
        }
        style={{
          width: "100%",
          height: "160px",
          objectFit: "cover",
          borderRadius: "8px",
          marginBottom: "14px",
          backgroundColor: "#f8f8f8",
        }}
      />

      <h3 style={{ margin: "0 0 8px", fontSize: "18px" }}>{product.name}</h3>
      <p style={{ color: "#666", minHeight: "40px", marginBottom: "10px" }}>
        {product.short_desc}
      </p>

      <Link
        to={`/product/${product.id}`}
        style={{
          color: "#007bff",
          fontWeight: "500",
          textDecoration: "none",
        }}
      >
        View Details →
      </Link>
    </div>
  );
};

export default ProductCard;
