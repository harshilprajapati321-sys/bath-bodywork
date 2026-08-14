import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { DecAction, IncAction, DelAction } from "./redux/Action";
import "./css/CartModal.css";
import "./css/Animations.css";

export default function CartModal({ isOpen, onClose }) {
  const data = useSelector((store) => store);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalprice = data.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay animate-fadeIn" onClick={onClose}></div>
      <div className="cart-modal animate-slideInRight">
        <div className="modal-header">
          <h2>Your Cart ({data.length} items)</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          {data.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              {data.map((el, i) => (
                <div key={i} className="cart-modal-item">
                  <img src={el.img} alt={el.name} />
                  <div className="item-details">
                    <h4>{el.name}</h4>
                    <p className="item-price">₹{el.price}</p>
                    <div className="quantity-controls">
                      <button onClick={() => dispatch(DecAction(i))}>-</button>
                      <span>{el.quantity}</span>
                      <button onClick={() => dispatch(IncAction(i))}>+</button>
                    </div>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => dispatch(DelAction(i))}
                  >
                    🗑️
                  </button>
                </div>
              ))}

              <div className="modal-footer">
                <div className="total-section">
                  <h3>Total: ₹{totalprice}</h3>
                </div>
                <button 
                  className="checkout-btn"
                  onClick={() => {
                    onClose();
                    navigate('/checkout');
                  }}
                >
                  🔒 Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
