import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from "../utils/CartContext";
import { formatPrice } from "../utils/helpers";
import "../styles/ProductCard.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
          {!product.inStock && <div className="out-of-stock">Tugagan</div>}
        </div>
        
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-description">{product.description}</p>
          <div className="product-rating">
            {'★'.repeat(Math.floor(product.rating))}
            {'☆'.repeat(5 - Math.floor(product.rating))}
            <span>({product.rating})</span>
          </div>
          <div className="product-price">{formatPrice(product.price)}</div>
        </div>
      </Link>
      
      <button 
        className={`btn btn-primary add-to-cart-btn ${!product.inStock ? 'disabled' : ''}`}
        onClick={handleAddToCart}
        disabled={!product.inStock}
      >
        {product.inStock ? "Savatga qo'shish" : "Tugagan"}
      </button>
    </div>
  );
};

export default ProductCard;