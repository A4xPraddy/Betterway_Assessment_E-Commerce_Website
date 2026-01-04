import React, { useState, useEffect, useMemo, memo } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import { fetchProducts } from './services/api';
import { useDebounce } from './hooks/useDebounce';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortOrder, setSortOrder] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const categories = useMemo(() => {
    if (!Array.isArray(products) || products.length === 0) {
      return [];
    }
    const uniqueCategories = [...new Set(
      products
        .filter(p => p && p.category)
        .map(p => p.category)
    )];
    return uniqueCategories.sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (!Array.isArray(products) || products.length === 0) {
      return [];
    }

    let result = products.filter(product => product && product.id);

    if (debouncedSearchTerm && debouncedSearchTerm.trim()) {
      const searchLower = debouncedSearchTerm.toLowerCase().trim();
      result = result.filter(product => 
        product.title && product.title.toLowerCase().includes(searchLower)
      );
    }

    if (selectedCategory) {
      result = result.filter(product => product.category === selectedCategory);
    }

    if (sortOrder === 'low-high') {
      result = [...result].sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortOrder === 'high-low') {
      result = [...result].sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    return result;
  }, [products, debouncedSearchTerm, selectedCategory, sortOrder]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSortOrder('');
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading products...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <CartProvider>
      <div className="app">
        <header className="app-header">
          <div>
            <h1>Mini E-Commerce</h1>
            <p className="author">made by Prasad Sharad Mitnapure</p>
          </div>
          <CartButton onClick={() => setIsCartOpen(true)} />
        </header>

        <main className="app-main">
          <FilterBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={categories}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
            onClearFilters={handleClearFilters}
          />

          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              No products found. Try adjusting your filters.
            </div>
          ) : (
            <div className="product-list">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>

        <Cart 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
        />
      </div>
    </CartProvider>
  );
}

const CartButton = ({ onClick }) => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <button className="cart-button" onClick={onClick}>
      <span>Cart</span>
      {totalItems > 0 && (
        <span className="cart-badge">{totalItems}</span>
      )}
    </button>
  );
};

const FilterBar = memo(({ 
  searchTerm, 
  onSearchChange, 
  selectedCategory, 
  onCategoryChange, 
  categories, 
  sortOrder, 
  onSortChange, 
  onClearFilters 
}) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Search:</label>
        <input 
          type="text" 
          placeholder="Search products..." 
          value={searchTerm} 
          onChange={(e) => onSearchChange(e.target.value)} 
        />
      </div>

      <div className="filter-group">
        <label>Category:</label>
        <select 
          value={selectedCategory} 
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Sort by Price:</label>
        <select 
          value={sortOrder} 
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="">Default</option>
          <option value="low-high">Low to High</option>
          <option value="high-low">High to Low</option>
        </select>
      </div>

      <button 
        onClick={onClearFilters} 
        className="clear-filters-btn"
      >
        Clear Filters
      </button>
    </div>
  );
});

FilterBar.displayName = 'FilterBar';

export default App;
