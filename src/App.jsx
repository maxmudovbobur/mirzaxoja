import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from "./utils/CartContext.jsx";
import { AppProvider } from "./utils/AppContext.jsx";

// Components
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import CartSidebar from "./components/CartSidebar.jsx";

// Pages
import Home from "./components/Home.jsx";
import Products from "./components/Products.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import Cart from "./components/Cart.jsx";
import Checkout from "./components/Checkout.jsx";
import About from "./components/About.jsx";
import "./styles/App.css"
function App() {
  return (
    <AppProvider>
      <CartProvider>
        <Router>
          <div className="App">
            <Header />
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/category/:slug" element={<Products />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/about" element={<About />} />
              </Routes>
            </main>
            <Footer />
            <CartSidebar />
          </div>
        </Router>
      </CartProvider>
    </AppProvider>
  );
}

export default App;