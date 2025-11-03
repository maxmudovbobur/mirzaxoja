import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from "../utils/useProducts";
import ProductGrid from "./ProductGrid.jsx";
import "../styles/Home.css";

const Home = () => {
  const { products, loading } = useProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Zamonaviy Mebellar Dunyosi</h1>
            <p className="hero-description">
              Uyingizga mos keladigan eng yaxshi va arzon mebellar faqat bizda
            </p>
            <Link to="/products" className="btn btn-primary hero-btn">
              Mahsulotlarni Ko'rish
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <h2 className="section-title">Tanlangan Mahsulotlar</h2>
          <ProductGrid products={featuredProducts} loading={loading} />
          
          <div className="view-all">
            <Link to="/products" className="btn btn-secondary">
              Barcha Mahsulotlarni Ko'rish
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature">
              <h3>🚚 Tez Yetkazib Berish</h3>
              <p>2 kun ichida bepul yetkazib berish</p>
            </div>
            <div className="feature">
              <h3>✅ Sifat Kafolati</h3>
              <p>Barcha mahsulotlarimiz sertifikatlangan</p>
            </div>
            <div className="feature">
              <h3>💳 Qulay To'lov</h3>
              <p>Bo'lib-bo'lib to'lash imkoniyati</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;