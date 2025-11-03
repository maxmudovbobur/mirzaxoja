import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from "../utils/useProducts";
import { useCart } from "../utils/CartContext.jsx";
import { formatPrice } from "../utils/helpers.jsx";
import Loading from "./Loading.jsx";
import "../styles/ProductDetail.css";

const ProductDetail = () => {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);

  const product = products.find(p => p.id === parseInt(id));

  if (loading) return <Loading />;
  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Mahsulot topilmadi</h2>
        <Link to="/products" className="btn btn-primary">Barcha mahsulotlar</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="product-detail">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Bosh sahifa</Link> / <Link to="/products">Mebellar</Link> / <span>{product.name}</span>
        </div>

        <div className="product-detail-content">
          <div className="product-images">
            <div className="main-image">
              <img src={product.images?.[selectedImage] || product.image} alt={product.name} />
            </div>
            <div className="image-thumbnails">
              {(product.images || [product.image]).map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.name} ${index + 1}`}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </div>
          </div>

          <div className="product-info">
            <h1 className="product-title">{product.name}</h1>
            <div className="product-rating">
              {'★'.repeat(Math.floor(product.rating))}
              {'☆'.repeat(5 - Math.floor(product.rating))}
              <span>({product.rating})</span>
            </div>
            <div className="product-price">{formatPrice(product.price)}</div>
            
            <div className="product-status">
              {product.inStock ? (
                <span className="in-stock">✅ Sotuvda mavjud</span>
              ) : (
                <span className="out-of-stock">❌ Tugagan</span>
              )}
            </div>

            <p className="product-description">{product.description}</p>

            <div className="product-features">
              <h3>Xususiyatlar:</h3>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>• {feature}</li>
                ))}
              </ul>
            </div>

            <div className="product-actions">
              <button 
                className={`btn btn-primary add-to-cart ${!product.inStock ? 'disabled' : ''}`}
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                {product.inStock ? "Savatga qo'shish" : "Tugagan"}
              </button>
              <button className="btn btn-secondary">
                Sevimlilarga qo'shish
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;