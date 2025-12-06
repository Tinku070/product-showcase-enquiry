import React, { useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

const ENQUIRY_API = "http://localhost:3001/api/enquiries";

const EnquiryForm = () => {
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(ENQUIRY_API, {
      product_id: id,
      ...form,
    });

    setSuccess(true);
  };

  return (
    <div style={{ padding: "30px 50px", maxWidth: "500px" }}>
      <Link to="/" style={{ textDecoration: "none", color: "#007bff" }}>
        ← Back
      </Link>

      <h2 style={{ marginTop: "20px" }}>Enquiry Form</h2>

      {success ? (
        <div
          style={{
            marginTop: "20px",
            padding: "14px",
            backgroundColor: "#d4edda",
            borderRadius: "6px",
            border: "1px solid #a3d9a5",
          }}
        >
          <h3>Thank you! Your enquiry has been submitted.</h3>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "14px", marginTop: "20px" }}
        >
          <input
            name="name"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={handleChange}
            style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />

          <input
            name="email"
            type="email"
            placeholder="Your Email"
            required
            value={form.email}
            onChange={handleChange}
            style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />

          <input
            name="phone"
            placeholder="Phone (optional)"
            value={form.phone}
            onChange={handleChange}
            style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            required
            value={form.message}
            onChange={handleChange}
            style={{
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              minHeight: "100px",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "10px",
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
            }}
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default EnquiryForm;
