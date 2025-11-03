import React, { useState } from "react";
import { useCart } from "../utils/CartContext";
import { calculateTotal, formatPrice } from "../utils/helpers";
import "../styles/Checkout.css";

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    payment: 'cash'
  });

  const totals = calculateTotal(cart);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Buyurtangiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.');
    clearCart();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Savat bo'sh</h2>
        <p>Buyurtma berish uchun avval mahsulot qo'shing</p>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div className="container">
        <h1>Buyurtma berish</h1>
        
        <div className="checkout-layout">
          <div className="checkout-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Ism Familya *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Telefon *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Manzil *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  rows="3"
                />
              </div>
              
              <div className="form-group">
                <label>To'lov usuli</label>
                <select
                  name="payment"
                  value={formData.payment}
                  onChange={handleChange}
                >
                  <option value="cash">Naqd pul</option>
                  <option value="card">Karta orqali</option>
                </select>
              </div>
              
              <button type="submit" className="btn btn-primary submit-order">
                Buyurtmani tasdiqlash
              </button>
            </form>
          </div>
          
          <div className="order-summary">
            <h3>Buyurtma xulosasi</h3>
            <div className="order-items">
              {cart.map(item => (
                <div key={item.id} className="order-item">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            
            <div className="order-totals">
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;