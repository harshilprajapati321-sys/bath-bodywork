import React from 'react';
import './css/Loader.css';

export default function Loader() {
  return (
    <div className="loader-overlay">
      <div className="loader-container">
        <div className="loader-spinner"></div>
        <div className="loader-text">Loading...</div>
      </div>
    </div>
  );
}
