import React from 'react';
import ProductCard from "./ProductCard.jsx";
import "../styles/ProductGrid.css";

const ProductGrid = ({ products, loading }) => {
  if (loading) {
    return (
      <div className="loading-grid">
        <div className="loading-spinner"></div>
        <p>Mebellar yuklanmoqda...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="no-products">
        <h3>Hech qanday mahsulot topilmadi</h3>
        <p>Boshqa kriteriyalar bilan qidiring</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;