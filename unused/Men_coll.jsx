import React, { useEffect, useState } from "react";
import axios from "axios";
import '../component/css/Body_care.css';


export default function Men_coll() {
  const [products, setProducts] = useState([]);
  const [sortOrder, setSortOrder] = useState(""); 

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:3000/men");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSort = (e) => {
    const order = e.target.value;
    setSortOrder(order);

    const sortedProducts = [...products].sort((a, b) => {
      if (order === "low") {
        return a.price - b.price;
      } else if (order === "high") {
        return b.price - a.price;
      } else {
        return 0; 
      }
    });

    setProducts(sortedProducts);
  };

  return (
    <div className="bodycare-container">
      <h1 className="bodycare-title">Men's Collection</h1>

      {/* Sorting Dropdown */}
      <div className="sort-container">
        <label htmlFor="sort">Sort by Price: </label>
        <select id="sort" value={sortOrder} onChange={handleSort}>
          <option value="">Select</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>

      <div className="product-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <div className="product-image">
              <img src={item.img} alt={item.name} />
            </div>

            <div className="product-info">
              <h3 className="product-name">{item.name}</h3>
              <p className="product-category">
                {item.category }
              </p>
              <h4 className="product-price">
                ₹ {Number(item.price).toLocaleString("en-IN")}
              </h4>
              <button className="add-btn">ADD TO CART</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
