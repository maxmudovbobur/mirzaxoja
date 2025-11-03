import React from 'react';
import { useCart } from "../utils/CartContext.jsx";
import { calculateTotal, formatPrice } from "../utils/helpers.jsx";
import CartItem from "./CartItem.jsx";
import "../styles/CartSidebar.css";

const CartSidebar = () => {
  const { cart, isCartOpen, setIsCartOpen, clearCart } = useCart();
  const totals = calculateTotal(cart);

  if (!isCartOpen) return null;

  return (
    <div className="cart-sidebar-overlay" onClick={() => setIsCartOpen(false)}>
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Savat ({cart.length})</h2>
          <button 
            className="close-btn"
            onClick={() => setIsCartOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="cart-content">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>Savat bo'sh</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
              
              <div className="cart-totals">
                <div className="total-row">
                  <span>Mahsulotlar:</span>
                  <span>{formatPrice(totals.subtotal)}</span>
                </div>
                <div className="total-row">
                  <span>Yetkazib berish:</span>
                  <span>
                    {totals.delivery === 0 ? 'Bepul' : formatPrice(totals.delivery)}
                  </span>
                </div>
                <div className="total-row grand-total">
                  <span>Jami:</span>
                  <span>{formatPrice(totals.total)}</span>
                </div>
              </div>

              <div className="cart-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={clearCart}
                >
                  Savatni tozalash
                </button>
                <button className="btn btn-primary">
                  Buyurtma berish
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;