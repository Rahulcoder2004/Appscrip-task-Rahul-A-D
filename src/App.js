import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Breadcrumbs from './components/Breadcrumbs';
import Footer from './components/Footer'; 
import './App.css';

const App = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [categories, setCategories] = useState([]);
  const [activeFilters, setActiveFilters] = useState({
    categories: [],
  });


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        setAllProducts(response.data);
        setFilteredProducts(response.data); 
        const uniqueCategories = [...new Set(response.data.map(p => p.category))];
        setCategories(uniqueCategories);
      } catch (err) {
        setError('Failed to fetch products.');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let tempProducts = [...allProducts];


    if (activeFilters.categories.length > 0) {
      tempProducts = tempProducts.filter(product =>
        activeFilters.categories.includes(product.category)
      );
    }

    setFilteredProducts(tempProducts);
  }, [activeFilters, allProducts]);



  const handleFilterChange = (filterType, value) => {
    setActiveFilters(prevFilters => {
      const currentValues = prevFilters[filterType];
      const newValues = currentValues.includes(value)
        ? currentValues.filter(item => item !== value) 
        : [...currentValues, value]; 

      return { ...prevFilters, [filterType]: newValues };
    });
  };

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <aside className={`filters-container ${showFilters ? 'open' : ''}`}>
          <Filters
            categories={categories}
            onFilterChange={handleFilterChange}
            activeFilters={activeFilters}
          />
        </aside>
        <section className="products-container">
          <div className="product-info-header">
            <Breadcrumbs />
            <button className="mobile-filter-toggle" onClick={() => setShowFilters(!showFilters)}>
              FILTER
            </button>
          </div>
          <ProductGrid products={filteredProducts} loading={loading} error={error} />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;