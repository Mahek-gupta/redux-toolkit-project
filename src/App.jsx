import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CartPage from './pages/Cart';
import ProductDetails from './pages/ProductDetails';
import OrderSuccess from './pages/OrderSuccess';
import './App.css';
import { Toaster } from './components/ui/sonner';

const App = () => {
  return (
    <div className="app-container">
      <Navbar />

      <main className="min-h-screen bg-slate-50/50" style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="*" element={<h2 className="text-center mt-20 font-bold">404 - पेज नहीं मिला! 🔍</h2>} />
        </Routes>
      </main>
      
      <Toaster position="top-center" richColors />
    </div>
  );
};

export default App;