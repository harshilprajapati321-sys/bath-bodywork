import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import './css/SearchResults.css';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const query = searchParams.get('q') || '';
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top
    if (query) {
      searchProducts(query);
    } else {
      setResults([]);
      setLoading(false);
    }
  }, [query]);

  const searchProducts = async (searchQuery) => {
    setLoading(true);
    try {
      // Fetch all categories
      const categories = ['candle', 'new', 'men', 'airfreshner', 'bodycare', 'hand', 'wallflower', 'giftshop'];
      const allProducts = [];

      // Fetch products from each category
      const promises = categories.map(category =>
        fetch(`http://localhost:3000/${category}`)
          .then(res => res.json())
          .catch(() => [])
      );

      const categoryResults = await Promise.all(promises);
      
      // Combine all products
      categoryResults.forEach((products, index) => {
        if (Array.isArray(products)) {
          products.forEach(product => {
            allProducts.push({
              ...product,
              category: categories[index]
            });
          });
        }
      });

      // Filter products based on search query
      const filtered = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      setResults(filtered);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleProductClick = (product) => {
    navigate(`/${product.category}/${product.id}`);
  };

  return (
    <div className="search-results-container">
      <div className="search-header">
        <h2>Search Results for "{query}"</h2>
        <p>{results.length} products found</p>
      </div>

      {loading ? (
        <div className="loading">Searching...</div>
      ) : results.length === 0 ? (
        <div className="no-results">
          <h3>No products found</h3>
          <p>Try searching with different keywords</p>
        </div>
      ) : (
        <div className="search-results-grid">
          {results.map((product) => (
            <div
              key={`${product.category}-${product.id}`}
              className="search-product-card"
              onClick={() => handleProductClick(product)}
            >
              <div className="search-product-image">
                <img src={product.img} alt={product.name} />
              </div>
              <div className="search-product-info">
                <h3>{product.name}</h3>
                <p className="search-product-category">{product.category}</p>
                <p className="search-product-price">₹{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
