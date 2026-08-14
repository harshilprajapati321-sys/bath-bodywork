import React, { useState, useRef, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, useLocation } from 'react-router-dom'
import CartModal from './CartModal'
import "./css/Nav.css";

export default function Header() {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [user, setUser] = useState(null);
    const cartData = useSelector((store) => store);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const profileRef = useRef(null);
    
    const totalItems = cartData.reduce((acc, item) => acc + item.quantity, 0);

    // Check if user is logged in
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsProfileOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleCartClick = () => {
        // Check if user is logged in
        if (!user) {
            alert('Please login to view cart');
            navigate('/login');
            return;
        }
        setIsCartOpen(true);
    };

    const handleAuthClick = () => {
        if (user) {
            setIsProfileOpen(!isProfileOpen);
        } else {
            navigate('/login');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        setIsProfileOpen(false);
        
        // Reset cart to guest cart
        dispatch({ type: 'RESET_CART' });
        
        navigate('/');
        window.location.reload(); // Refresh to update cart
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
        }
    };

    return (
        <div>
            {location.pathname === '/' && (
                <div className="top-strip text-center">
                    Body Care - ₹1499 Online & Select stores{" "}
                    <button className="shop-link" onClick={() => navigate('/')}>Shop Now</button>
                </div>
            )}

            {/*  Main Navbar */}
            <div className="main-navbar shadow-sm">
                <div className="container">
                    <div className="row align-items-center">

                        {/* Left (Search) */}
                        <div className="col-4 d-flex justify-content-start">
                            <form className="search-box" onSubmit={handleSearch}>
                                <input
                                    type="text"
                                    placeholder="Search for perfume & cologne"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <button type="submit" className="search-btn">🔍</button>
                            </form>
                        </div>

                        {/* Center (Logo) */}
                        <div className="col-4 text-center">
                            <img
                                src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dwec709cae/images/Logo-B.png"
                                alt="Bath & Body Works Logo"
                                className="logo-img"
                                onClick={() => navigate('/')}
                                style={{ cursor: 'pointer' }}
                            />
                        </div>

                        {/* Right (User + Cart) */}
                        <div className="col-4 d-flex justify-content-end align-items-center gap-3">
                            <div className="profile-container" ref={profileRef}>
                                <button className="btn icon-btn" onClick={handleAuthClick} title={user ? 'Profile' : 'Login'}>
                                    <img src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dw00e2b798/images/MyAccountlogin.png" alt="" />
                                </button>
                                
                                {user && isProfileOpen && (
                                    <div className="profile-dropdown">
                                        <div className="profile-header">
                                            <div className="profile-avatar">
                                                {user?.name?.charAt(0).toUpperCase()}
                                            </div>
                                            <div className="profile-info">
                                                <h4>{user?.name}</h4>
                                                <p>{user?.email}</p>
                                            </div>
                                        </div>
                                        <div className="profile-divider"></div>
                                        <button className="profile-logout-btn" onClick={handleLogout}>
                                            <span>🚪</span> Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                            
                            <button 
                                className="btn icon-btn position-relative"
                                onClick={handleCartClick}
                            >
                                <img src="https://www.bathandbodyworks.in/on/demandware.static/Sites-BathAndBodyWorks-Site/-/default/dw9b67921b/images/AddToBag.png" alt="" />
                                <span className="cart-badge">{totalItems}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </div>
    )
}
