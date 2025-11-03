import React, { useMemo } from 'react';
import { useApp } from "../utils/AppContext.jsx";
import { useProducts } from "../utils/useProducts";
import { getCategoryProducts } from "../utils/helpers.jsx";
import ProductGrid from "./ProductGrid.jsx";
import SearchBar from "./SearchBar.jsx";
import CategoryFilter from "./CategoryFilter.jsx";
import "../styles/Products.css";

const Products = () => {
  const { products, loading } = useProducts();
  const { searchTerm, selectedCategory, sortBy } = useApp();

  const filteredProducts = useMemo(() => {
    let filtered = getCategoryProducts(products, selectedCategory);
    
    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [products, selectedCategory, searchTerm, sortBy]);

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-header">
          <h1>Barcha Mebellar</h1>
          <p>{filteredProducts.length} ta mahsulot topildi</p>
        </div>

        <div className="products-controls">
          <SearchBar />
          <select 
            className="sort-select"
            value={sortBy}
            onChange={(e) => useApp().setSortBy(e.target.value)}
          >
            <option value="name">Ism bo'yicha</option>
            <option value="price-low">Arzondan qimmatga</option>
            <option value="price-high">Qimmatdan arzonga</option>
            <option value="rating">Reyting bo'yicha</option>
          </select>
        </div>

        <div className="products-layout">
          <div className="sidebar">
            <CategoryFilter />
          </div>
          
          <div className="products-content">
            <ProductGrid products={filteredProducts} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;