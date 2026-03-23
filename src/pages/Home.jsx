import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../features/products/productSlice';
import { Link } from 'react-router-dom';

const Home = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector(state => state.app);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "electronics", "jewelery", "men's clothing", "women's clothing"];

  // --- Filter Logic ---
  const filteredProducts = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  // Loading and Error States
  if (loading) return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Loading OmniCommerce Store...</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <div key={n} className="skeleton-card" style={{height:'300px', background:'#eee'}}></div>)}
      </div>
    </div>
  );

  if (error) return <h2 style={{ color: 'red', textAlign: 'center' }}>{error}</h2>;
  return (
    <div style={{ padding: '20px' }}>
      {/* 1. Search & Filter Section */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <input 
          type="text" 
          placeholder="Search items..."
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '12px', width: '350px', borderRadius: '25px', border: '1px solid #ddd', marginBottom: '15px', outline: 'none' }}
        />
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '8px 20px',
                backgroundColor: selectedCategory === cat ? '#2c3e50' : '#f0f0f0',
                color: selectedCategory === cat ? '#fff' : '#333',
                border: 'none', borderRadius: '20px', cursor: 'pointer', transition: '0.3s'
              }}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Product Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
        gap: '25px' 
      }}>
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card" style={styles.card}>
            {/* इमेज पर क्लिक करने से Product Details पेज खुलेगा */}
            <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <img src={product.image} alt={product.title} style={styles.image} />
              <h3 style={styles.title}>{product.title.slice(0, 35)}...</h3>
            </Link>
            
            <p style={styles.price}>₹{(product.price * 80).toFixed(0)}</p>
            
            <button 
              onClick={() => dispatch(addToCart(product))}
              style={styles.addButton}
            >
              Add to Cart 🛒
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Styles ---
const styles = {
  card: {
    border: '1px solid #eee',
    borderRadius: '15px',
    padding: '20px',
    textAlign: 'center',
    backgroundColor: '#fff',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    transition: 'transform 0.2s',
  },
  image: { width: '100%', height: '150px', objectFit: 'contain', marginBottom: '15px' },
  title: { fontSize: '15px', height: '45px', overflow: 'hidden', margin: '10px 0' },
  price: { fontSize: '18px', fontWeight: 'bold', color: '#27ae60', margin: '10px 0' },
  addButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    width: '100%',
    fontWeight: 'bold'
  }
};

export default Home;