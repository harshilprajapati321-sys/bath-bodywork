import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DecAction, IncAction, DelAction } from "./redux/Action";
import "./css/Cart.css";
import "./css/Animations.css";

export default function Cart() {
  const data = useSelector((store) => store);
  const dispatch = useDispatch();

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top
  }, []);

  const totalprice = data.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  return (
    <div className="cart-container animate-fadeIn">
      {data.map((el, i) => (
        <div key={i} className="cart-item animate-scaleIn hover-lift" style={{animationDelay: `${i * 0.1}s`}}>
          <img src={el.img} alt={el.name} className="smooth-transition" />
          <div className="cart-details">
            <h3>{el.name}</h3>
            <p className="price">₹{el.price}</p>
            <p>Quantity: {el.quantity}</p>
          </div>

          <div className="cart-actions">
            <button className="smooth-transition hover-scale" onClick={() => dispatch(IncAction(i))}>+</button>
            <button className="smooth-transition hover-scale" onClick={() => dispatch(DecAction(i))}>-</button>
            <button className="smooth-transition hover-scale" onClick={() => dispatch(DelAction(i))}>Remove</button>
          </div>
        </div>
      ))}

      <h2 className="total-price animate-fadeIn animate-pulse" style={{animationDelay: '0.3s'}}>Total Price: ₹{totalprice}</h2>
    </div>
  );
}
