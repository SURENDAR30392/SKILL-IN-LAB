import React, { useState } from "react";
import "./App.css";

function App() {
  const products = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Bag", price: 500, category: "Bags" },
    { name: "Laptop", price: 60000, category: "Electronics" },
    { name: "Headphones", price: 2000, category: "Electronics" },
  ];

  const categories = ["All", "Stationery", "Bags", "Electronics"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter logic
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="container">
      <h1>🛒 Product Catalog</h1>

      {/* Dropdown Filter */}
      <div className="dropdown-section">
        <label htmlFor="category">Filter by Category: </label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Product Cards */}
      <div className="product-container">
        {filteredProducts.map((product, index) => (
          <div key={index} className="card">
            <h3>{product.name}</h3>
            <p>💰 ₹{product.price}</p>
            <p>📦 Category: {product.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
