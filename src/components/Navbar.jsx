import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import "../styles/Navbar.css";

const Navbar = () => {
  const location = useLocation();

  const categories = [
    { name: 'Barchasi', slug: 'all' },
    { name: 'Divan', slug: 'divan' },
    { name: 'Stol', slug: 'stol' },
    { name: 'Kreslo', slug: 'kreslo' },
    { name: 'Shifoner', slug: 'shifoner' },
    { name: 'Stul', slug: 'stul' }
  ];

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-categories">
          {categories.map(category => (
            <Link
              key={category.slug}
              to={category.slug === 'all' ? '/products' : `/category/${category.slug}`}
              className={`nav-category ${location.pathname.includes(category.slug) ? 'active' : ''}`}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;