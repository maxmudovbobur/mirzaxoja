import React from 'react';
import { useApp } from "../utils/AppContext";
import "../styles/CategoryFilter.css";

const CategoryFilter = () => {
  const { selectedCategory, setSelectedCategory } = useApp();

  const categories = [
    { id: 'all', name: 'Barchasi' },
    { id: 'divan', name: 'Divan' },
    { id: 'stol', name: 'Stol' },
    { id: 'kreslo', name: 'Kreslo' },
    { id: 'shifoner', name: 'Shifoner' },
    { id: 'stul', name: 'Stul' }
  ];

  return (
    <div className="category-filter">
      <h3>Kategoriyalar</h3>
      <div className="category-buttons">
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;