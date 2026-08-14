import React from "react";
import '../component/css/Shop.css';


export default function Shop() {
  return (
    <div className="shop-container">
      {/* Heading */}
      <h2 className="shop-title">Shop By Fragrance</h2>
      <hr className="divider" />

      {/* Banner Image */}
      <div className="shop-banner">
        <img
          src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dwa71a7d73/CCD%2088.gif"
          alt="Shop By Fragrance"
        />
      </div>
    </div>
  );
}
