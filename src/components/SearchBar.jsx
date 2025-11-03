import React from 'react';
import { useApp } from "../utils/AppContext";
import "../styles/SearchBar.css";

const SearchBar = () => {
  const { searchTerm, setSearchTerm } = useApp();

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Mebel qidirish..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      <button className="search-btn">Qidirish</button>
    </div>
  );
};

export default SearchBar;