import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

const API_URL = "http://localhost:3001/api/products";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const loadProducts = async () => {
      const response = await axios.get(API_URL, {
        params: { search, category, page }
      });
      setProducts(response.data.products);
      setTotalPages(response.data.totalPages);
    };

    loadProducts();
  }, [search, category, page]);

  return (
    <div style={{ padding: "30px 50px" }}>
      <h2 style={{ marginBottom: "20px" }}>Product Showcase</h2>

      {/* search + category row */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            width: "300px"
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc"
          }}
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Wearables">Wearables</option>
          <option value="Furniture">Furniture</option>
          <option value="Sports">Sports</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      {/* product grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "20px"
        }}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* pagination */}
      <div style={{ marginTop: "25px", display: "flex", alignItems: "center", gap: "10px" }}>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: page === 1 ? "#eee" : "#fff"
          }}
        >
          Prev
        </button>

        <span>Page {page} of {totalPages}</span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: page === totalPages ? "#eee" : "#fff"
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Home;
