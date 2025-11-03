import React from 'react';
import { useCart } from "../utils/CartContext";
import { formatPrice } from "../utils/helpers";
import "../styles/CartItem.css";

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    updateQuantity(item.id, newQuantity);
  };

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      
      <div className="cart-item-info">
        <h4 className="cart-item-name">{item.name}</h4>
        <p className="cart-item-price">{formatPrice(item.price)}</p>
        
        <div className="quantity-controls">
          <button 
            className="quantity-btn"
            onClick={() => handleQuantityChange(item.quantity - 1)}
          >
            -
          </button>
          <span className="quantity">{item.quantity}</span>
          <button 
            className="quantity-btn"
            onClick={() => handleQuantityChange(item.quantity + 1)}
          >
            +
          </button>
        </div>
      </div>
      
      <div className="cart-item-total">
        {formatPrice(item.price * item.quantity)}
      </div>
      
      <button 
        className="remove-btn"
        onClick={() => removeFromCart(item.id)}
      >
        ×
      </button>
    </div>
  );
};

export default CartItem;