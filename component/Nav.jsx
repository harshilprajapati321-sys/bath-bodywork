import React from "react";
import { Link } from "react-router-dom";
import "./css/Nav.css";

export default function Nav() {
  return (
    <div className="menu-bar border-top">
      <ul className="menu-list">
        <li><Link to="/TopOffer">Top Offers</Link></li>
        <li><Link to="/New">New</Link></li>
        <li><Link to="/Gift_shop">Gifts Shop</Link></li>
        <li><Link to="/Men_coll">Men's Collection</Link></li>
        <li><Link to="/Shop">Shop By Fragrance</Link></li>
        <li><Link to="/Get_insp">Get Inspired</Link></li>
      </ul>
    </div>
  );
}
