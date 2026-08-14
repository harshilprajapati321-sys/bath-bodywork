import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import './css/Checkout.css';
import './css/Animations.css';

export default function Checkout() {
  const cartData = useSelector((store) => store);
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Check if user is logged in
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      // Pre-fill user data
      setShippingDetails(prev => ({
        ...prev,
        fullName: userData.name || '',
        email: userData.email || ''
      }));
    }
  }, []);

  const [shippingDetails, setShippingDetails] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  // Predefined Coupon Codes
  // const availableCoupons = {
  //   'WELCOME10': { type: 'percentage', value: 10, description: '10% off on your order' },
  //   'SAVE20': { type: 'percentage', value: 20, description: '20% off on your order' },
  //   'FLAT100': { type: 'fixed', value: 100, description: '₹100 off on your order' },
  //   'FLAT200': { type: 'fixed', value: 200, description: '₹200 off on orders above ₹1000' },
  //   'FIRSTORDER': { type: 'percentage', value: 15, description: '15% off for first order' },
  //   'FESTIVE25': { type: 'percentage', value: 25, description: '25% off festive sale' },
  // };

  const subtotal = cartData.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 1000 ? 0 : 50;
  const gst = Math.round(subtotal * 0.18); // 18% GST

  // Calculate discount
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percentage') {
      discount = Math.round((subtotal * appliedCoupon.value) / 100);
    } else if (appliedCoupon.type === 'fixed') {
      discount = appliedCoupon.value;
    }
  }

  const total = subtotal + shipping + gst - discount;

  const handleInputChange = (e) => {
    setShippingDetails({
      ...shippingDetails,
      [e.target.name]: e.target.value,
    });
  };

  // const handleApplyCoupon = () => {
  //   const trimmedCode = couponCode.trim().toUpperCase();

  //   if (!trimmedCode) {
  //     setCouponError('Please enter a coupon code');
  //     return;
  //   }

  //   if (availableCoupons[trimmedCode]) {
  //     const coupon = availableCoupons[trimmedCode];

  //     // Check minimum order value for FLAT200
  //     if (trimmedCode === 'FLAT200' && subtotal < 1000) {
  //       setCouponError('This coupon is valid only on orders above ₹1000');
  //       return;
  //     }

  //     setAppliedCoupon({ code: trimmedCode, ...coupon });
  //     setCouponError('');
  //     setCouponCode('');
  //   } else {
  //     setCouponError('Invalid coupon code');
  //     setAppliedCoupon(null);
  //   }
  // };

  // const handleRemoveCoupon = () => {
  //   setAppliedCoupon(null);
  //   setCouponCode('');
  //   setCouponError('');
  // };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    // Check if user is logged in
    if (!user) {
      alert('Please login to place order');
      navigate('/login');
      return;
    }

    if (cartData.length === 0) {
      alert('Your cart is empty');
      return;
    }

    // Validate form
    const { fullName, email, phone, address, city, state, pincode } = shippingDetails;
    if (!fullName || !email || !phone || !address || !city || !state || !pincode) {
      alert('Please fill all shipping details');
      return;
    }


    setOrderPlaced(true);

    // Clear cart after 3 seconds and redirect
    setTimeout(() => {
      localStorage.removeItem('cart');
      navigate('/');
      window.location.reload();
    }, 3000);
  };

  // Show login required message if not logged in
  if (!user) {
    return (
      <div className="checkout-container">
        <div className="checkout-error">
          <h2>Please Login</h2>
          <p>You need to login to proceed with checkout</p>
          <button onClick={() => navigate('/login')} className="login-btn">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  if (cartData.length === 0) {
    return (
      <div className="checkout-container">
        <div className="checkout-error">
          <h2>Your Cart is Empty</h2>
          <p>Add some products to your cart before checkout</p>
          <button onClick={() => navigate('/')} className="login-btn">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="checkout-container">
        <div className="order-success">
          <div className="success-icon">✅</div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for your order. You will receive a confirmation email shortly.</p>
          <p className="redirect-msg">Redirecting to home page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container animate-fadeIn">
      <h1 className="checkout-title animate-slideInLeft">🔒 Secure Checkout</h1>

      <div className="checkout-grid">
        {/* Left Side - Shipping & Payment */}
        <div className="checkout-left animate-slideInLeft" style={{ animationDelay: '0.2s' }}>
          {/* Shipping Details */}
          <div className="checkout-section">
            <h2>🚀 Shipping Details</h2>
            <form onSubmit={handlePlaceOrder}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={shippingDetails.fullName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={shippingDetails.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={shippingDetails.phone}
                  onChange={handleInputChange}
                  placeholder="10-digit mobile number"
                  required
                />
              </div>

              <div className="form-group">
                <label>Address *</label>
                <textarea
                  name="address"
                  value={shippingDetails.address}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="House No., Street, Area"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={shippingDetails.city}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    value={shippingDetails.state}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  value={shippingDetails.pincode}
                  onChange={handleInputChange}
                  placeholder="6-digit pincode"
                  maxLength="6"
                  required
                />
              </div>

              {/* Payment Method */}
              <div className="checkout-section">
                <h2>💳 Payment Method</h2>
                <div className="payment-options">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>💵 Cash on Delivery</span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>💳 Credit/Debit Card</span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span>📱 UPI Payment</span>
                  </label>
                </div>
              </div>

              <button type="submit" className="place-order-btn hover-lift smooth-transition hover-glow">
                💰 Place Order - ₹{total}
              </button>
            </form>
          </div>
        </div>

        {/* Right Side - Order Summary */}
        <div className="checkout-right animate-slideInRight" style={{ animationDelay: '0.2s' }}>
          <div className="order-summary">
            <h2>🧾 Order Summary</h2>

            <div className="summary-items">
              {cartData.map((item, index) => (
                <div key={index} className="summary-item">
                  <img src={item.img} alt={item.name} />
                  <div className="summary-item-info">
                    <h4>{item.name}</h4>
                    <p>Qty: {item.quantity}</p>
                  </div>
                  <p className="summary-item-price">₹{item.price * item.quantity}</p>
                </div>
              ))}
            </div>

            {/* <div className="summary-divider"></div>

           Coupon Section
            <div className="coupon-section">
              <h3>🎟️ Have a Coupon?</h3>
              {!appliedCoupon ? (
                <>
                  <div className="coupon-input-group">
                    <input
                      type="text"
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCode(e.target.value.toUpperCase());
                        setCouponError('');
                      }}
                      className="coupon-input"
                    />
                    <button onClick={handleApplyCoupon} className="apply-coupon-btn">
                      Apply
                    </button>
                  </div>
                  {couponError && <p className="coupon-error">❌ {couponError}</p>}

                  <div className="available-coupons">
                    <p className="coupons-title">Available Coupons:</p>
                    {Object.keys(availableCoupons).map((code) => (
                      <div key={code} className="coupon-chip" onClick={() => setCouponCode(code)}>
                        <span className="coupon-code">{code}</span>
                        <span className="coupon-desc">{availableCoupons[code].description}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="applied-coupon">
                  <div className="applied-coupon-info">
                    <span className="applied-icon">✅</span>
                    <div>
                      <p className="applied-code">{appliedCoupon.code}</p>
                      <p className="applied-desc">{appliedCoupon.description}</p>
                    </div>
                  </div>
                  <button onClick={handleRemoveCoupon} className="remove-coupon-btn">
                    Remove
                  </button>
                </div>
              )}
            </div>  */}

            <div className="summary-divider"></div>

            <div className="summary-totals">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="summary-row">
                <span>GST (18%)</span>
                <span>₹{gst}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'free-shipping' : ''}>
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </span>
              </div>
              {shipping === 0 && (
                <p className="free-shipping-msg">🎉 You saved ₹50 on shipping!</p>
              )}
              {appliedCoupon && (
                <div className="summary-row discount-row">
                  <span>Discount ({appliedCoupon.code})</span>
                  <span className="discount-amount">-₹{discount}</span>
                </div>
              )}
              <div className="summary-divider"></div>
              <div className="summary-row total-row">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
