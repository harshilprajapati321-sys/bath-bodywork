import React from 'react'
import "./css/Nav.css";


export default function Footer() {
    return (
        <div>
            <footer className="footer">
                <div className="container footer-main">
                    {/* === Left Side Subscribe Section === */}
                    <div className="footer-subscribe">
                        <h5>
                            Get email offers and latest news from Bath & Body Works!
                        </h5>
                        <div className="subscribe-box">
                            <input type="email" placeholder="Enter your Email" />
                            <button>SUBSCRIBE</button>
                        </div>
                    </div>

                    {/* === Footer Links === */}
                    <div className="footer-links">
                        <div>
                            <h6>CUSTOMER CARE</h6>
                            <ul>
                                <li>Help & FAQs</li>
                                <li>Shipping</li>
                                <li>Returns & Exchanges</li>
                                <li>E-Gift Card Terms & Conditions</li>
                                <li>Order Tracking</li>
                                <li>Contact Us</li>
                            </ul>
                        </div>

                        <div>
                            <h6>MY ACCOUNT</h6>
                            <ul>
                                <li>Sign In or Sign Up</li>
                                <li>Order History</li>
                                <li>My Love-It List</li>
                            </ul>
                        </div>

                        <div>
                            <h6>DISCOVER</h6>
                            <ul>
                                <li>Our Story</li>
                                <li>New & Now</li>
                            </ul>
                        </div>

                    </div>
                </div>

                {/* === Social Icons + Cards === */}
                <div className="container footer-extra">
                    <div className="social">
                        <h6>GET CONNECTED</h6>
                        <div className="icons">
                            <a>
                                <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" />
                            </a>
                            <a>
                                <img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" alt="YouTube" />
                            </a>
                            <a>
                                <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" />
                            </a>
                        </div>
                    </div>

                  
                </div>

                {/* === Middle Slogan === */}
                <div className="footer-slogan">
                    <h4>
                        WE JUST WANT YOU TO <span>❤</span> IT!
                    </h4>
                </div>

                {/* === Policies === */}
                <div className="footer-policies">
                    <p>Terms Of Use | Privacy Policy | Terms and Conditions</p>
                </div>
            </footer>
        </div>
    )
}
