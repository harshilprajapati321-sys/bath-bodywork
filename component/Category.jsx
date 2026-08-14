import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import './css/Category.css'
import './css/Animations.css'
import Loader from './Loader'

export default function Category() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { category } = useParams();
    
    const fetchProducts = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`http://localhost:3000/${category}`);
            setProducts(res.data);
        } catch (err) {
            console.error("Error fetching products:", err);
        } finally {
            setTimeout(() => setLoading(false), 400);
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0); // Scroll to top
        fetchProducts();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [category]); // update when category changes

    if (loading) {
        return <Loader />;
    }

    return (
        <div className="product-grid">
            {products.map((item, index) => (
                <div className="product-card hover-lift animate-scaleIn" key={item.id} style={{animationDelay: `${index * 0.05}s`}}>
                    <div className="product-image">
                        <Link to={`/${category}/${item.id}`}>
                            <img src={item.img} alt={item.name} className="smooth-transition hover-scale" />
                        </Link>
                    </div>
                    <div className="product-info">
                        <h3 className="product-name">{item.name}</h3>
                        <p className="product-category">{item.category}</p>
                        <h4 className="product-price">
                            ₹ {Number(item.price).toLocaleString("en-IN")}
                        </h4>
                    </div>
                </div>
            ))}
        </div>
    )
}
