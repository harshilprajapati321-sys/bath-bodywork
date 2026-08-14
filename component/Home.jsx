import React, { useState, useEffect } from "react";
import axios from "axios";
import "./css/Nav.css";
import "./css/Animations.css";
import { Link } from "react-router-dom";
import Loader from "./Loader";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setTimeout(() => setLoading(false), 500); // Minimum loading time for smooth UX
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top
    fetchProducts();
  }, []);



  if (loading) {
    return <Loader />;
  }

  return (
    <>
      {/* === PROMO BANNERS === */}
      <br />
      <div className="promo-img animate-fadeIn" style={{height:'400'}}>
        <img
          src="https://www.bathandbodyworks.in/dw/image/v2/BGSC_PRD/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw5c7ed125/homepage-new/III01.jpg"
        />
      </div>
      <br />
      <div className="promo-img animate-fadeIn" style={{animationDelay: '0.2s'}}>
        <img
          src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw61a25780/GGG%2079.webp"
          alt="offer banner"
        />
      </div>
      <br />

      {/* === SHOP BY CATEGORY === */}

      {/* === PRODUCT SECTION === */}
      <div className="bodycare-container animate-fadeIn" style={{animationDelay: '0.3s'}}>
        <h2 className="fw-bold mb-4">SHOP BY CATEGORY</h2>

        <div className="product-grid">
          {products.map((item, index) => (
            <div className="product-card hover-lift animate-scaleIn" key={item.id} style={{animationDelay: `${index * 0.1}s`}}>
              <div className="product-image">
                <Link to={`/${item.category}`}><img src={item.img} alt={item.name} /></Link>
              </div>

              <div className="product-info">
                <h3 className="product-name">{item.name}</h3>
                <p className="product-category">{item.category}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
      <br />
      <div className="promo-img animate-fadeIn" style={{animationDelay: '0.5s'}}>
        <img
          src="https://www.bathandbodyworks.in/on/demandware.static/-/Sites-BathAndBodyWorks-Library/default/dw0ec20703/GGG%2080.webp"
          alt="offer banner"
        />
      </div>

      {/* === DESCRIPTION SECTION === */}
      <div className="about-store my-5 animate-fadeIn" style={{animationDelay: '0.6s'}}>
        <div className="container">
          <h2>Bath & Body Works</h2>
          <p>
            Bath and Body Works is your go-to place for self-care gifts that
            surprise and delight. From iconic home fragrances found in Bath and
            Body Works candles to the moisturizing skin care of Bath and Body Works
            lotion, we make picking out your perfect something special a sensational
            experience.
          </p>
          <p>
            Whether you’re looking for fragrances to get the vibe right or body care
            items to get your skin right, our wellness selection has what you want.
            And for those moments when you have to leave home, don’t forget to grab a
            PocketBac for some easy, clean fragrance fun on the go.
          </p>
        </div>
      </div>
    </>
  );
}
