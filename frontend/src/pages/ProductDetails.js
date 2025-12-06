import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

const API_URL = "http://localhost:3001/api/products";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`${API_URL}/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <p style={{ padding: "20px" }}>Loading product...</p>;

  return (
    <div style={{ padding: "30px 50px" }}>
      <Link to="/" style={{ color: "#007bff", textDecoration: "none" }}>
        ← Back to Products
      </Link>

      <div style={{ display: "flex", gap: "40px", marginTop: "30px" }}>
        <img
          src={product.image_url}
          alt={product.name}
          onError={(e) => (e.target.src = "https://placehold.co/600x400?text=No+Image")}
          style={{
            width: "450px",
            height: "320px",
            objectFit: "cover",
            borderRadius: "10px",
            backgroundColor: "#f5f5f5",
          }}
        />

        <div>
          <h2>{product.name}</h2>

          <p style={{ marginTop: "10px" }}>
            <strong>Category:</strong> {product.category}
          </p>

          <p style={{ marginTop: "12px", color: "#444" }}>
            {product.short_desc}
          </p>

          <p style={{ marginTop: "12px", color: "#666" }}>
            {product.long_desc}
          </p>

          <h3 style={{ marginTop: "18px" }}>₹{product.price}</h3>

          <Link to={`/enquiry/${product.id}`}>
            <button
              style={{
                marginTop: "22px",
                padding: "12px 18px",
                backgroundColor: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
              }}
            >
              Enquire Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
