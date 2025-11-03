import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  return (
    <AppContext.Provider value={{
      searchTerm,
      setSearchTerm,
      selectedCategory,
      setSelectedCategory,
      sortBy,
      setSortBy
    }}>
      {children}
    </AppContext.Provider>
  );
};