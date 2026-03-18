import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import LandingPage from './pages/LandingPage';
import CategoryPage from './pages/CategoryPage';
import CartPage from './pages/CartPage';
import AllDealsPage from './pages/AllDealsPage';
import JoinPride from './pages/JoinPride';
import CateringPage from './pages/CateringPage';
import OurStory from './pages/OurStory';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  const cartCount = cart.length;

  return (
    <Router>
      <div className="app-container">
        <Header cartCount={cartCount} />
        
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/menu/:id" element={<CategoryPage addToCart={addToCart} />} />
            <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
            <Route path="/deals" element={<AllDealsPage addToCart={addToCart} />} />
            <Route path="/join-pride" element={<JoinPride />} />
            <Route path="/catering" element={<CateringPage addToCart={addToCart} />} />
            <Route path="/our-story" element={<OurStory />} />
          </Routes>
          
          <footer style={{ background: '#111', color: '#fff', padding: '60px 0', textAlign: 'center' }}>
            <div className="container">
              <h2 className="brand-font" style={{ fontSize: '3rem', color: '#FFC107' }}>LC<sup style={{ fontSize: '1.5rem' }}>2</sup></h2>
              <p style={{ opacity: 0.5, marginTop: '10px' }}>© 2026 Lion Crispy Chicken. India's Crispiest Hunt.</p>
            </div>
          </footer>
        </main>
      </div>
    </Router>
  );
}

export default App;
