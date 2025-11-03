import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from "../utils/CartContext.jsx";
import { calculateTotal, formatPrice } from "../utils/helpers.jsx";
import CartItem from "./CartItem.jsx";
import "../styles/Cart.css";

const Cart = () => {
  const { cart, clearCart } = useCart();
  const totals = calculateTotal(cart);

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="container">
          <h2>Savat bo'sh</h2>
          <p>Siz hali hech narsa qo'shmagansiz</p>
          <Link to="/products" className="btn btn-primary">
            Mahsulotlarni Ko'rish
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>Savat</h1>
          <button onClick={clearCart} className="btn btn-danger">
            Savatni tozalash
          </button>
        </div>

        <div className="cart-layout">
          <div className="cart-items-section">
            {cart.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="cart-summary">
            <h3>Buyurtma xulosasi</h3>
            <div className="summary-row">
              <span>Mahsulotlar:</span>
              <span>{formatPrice(totals.subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Yetkazib berish:</span>
              <span>
                {totals.delivery === 0 ? 'Bepul' : formatPrice(totals.delivery)}
              </span>
            </div>
            <div className="summary-row total">
              <span>Jami:</span>
              <span>{formatPrice(totals.total)}</span>
            </div>

            <Link to="/checkout" className="btn btn-primary checkout-btn">
              Buyurtma berish
            </Link>
            
            <Link to="/products" className="continue-shopping">
              Davom etish
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;