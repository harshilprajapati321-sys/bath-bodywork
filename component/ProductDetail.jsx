import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {useDispatch} from "react-redux"
import './css/ProductDetail.css';
import './css/Animations.css';
import { myAction } from './redux/Action';
import Loader from './Loader';

export default function ProductDetail() {
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const { category, id } = useParams();
  const dispatch=useDispatch()
  const navigate=useNavigate()
  console.log(category,id)

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top
    setLoading(true);
    fetch(`http://localhost:3000/${category}/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.log(err))
      .finally(() => setTimeout(() => setLoading(false), 400));
  }, [category, id]);

  function AddToCart(){
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
      alert('Please login to add items to cart');
      navigate('/login');
      return;
    }
    dispatch(myAction(product))
    navigate("/cart")
  }

  function BuyNow(){
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
      alert('Please login to buy this product');
      navigate('/login');
      return;
    }
    dispatch(myAction(product))
    navigate("/checkout")
  }


  if (loading) {
    return <Loader />;
  }

  return (
    <div className="product-detail-container">
      {/* IMAGE SECTION */}
      <div className="product-detail-images animate-slideInLeft">
        <div className="main-image">
          <img src={product.img} alt={product.name} className="hover-scale smooth-transition" />
        </div>
      </div>

      {/* PRODUCT INFO */}
      <div className="product-detail-info animate-slideInRight">
        <h1 className="animate-fadeIn">{product.name}</h1>
        <p className="category animate-fadeIn" style={{animationDelay: '0.1s'}}>{product.category}</p>
        <h2 className="price animate-fadeIn" style={{animationDelay: '0.2s'}}>₹ {Number(product.price).toLocaleString("en-IN")}</h2>
        <p className="description animate-fadeIn" style={{animationDelay: '0.3s'}}>
          {product.description}
        </p>
        <div className="btns animate-fadeIn" style={{animationDelay: '0.4s'}}>
          <button className="btn-add hover-lift smooth-transition" onClick={AddToCart}>Add to Cart</button>
          <button className="btn-buy hover-lift smooth-transition" onClick={BuyNow}>Buy Now</button>
        </div>
      </div>
    </div>
  );
}
