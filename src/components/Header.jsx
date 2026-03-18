import React, { useState, useEffect } from 'react';
import { ShoppingCart, MapPin, Search, User, ChevronDown, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import lionLogo from '../assets/images/lion_logo.png';
import { menuData } from '../data/menuData';

const ReactiveSearch = () => {
  const [isFocused, setIsFocused] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Flatten menu items for searching
  const allItems = Object.keys(menuData).flatMap(catId => 
    menuData[catId].items.map(item => ({ ...item, category: catId }))
  );

  useEffect(() => {
    const term = query.trim().toLowerCase();
    if (term === "") {
      setResults([]);
    } else {
      const filtered = allItems.filter(item => 
        item.name.toLowerCase().includes(term) || 
        item.desc.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term)
      );
      setResults(filtered.slice(0, 5));
    }
  }, [query]);

  return (
    <div className={`search-wrapper-v9 ${isFocused ? 'active' : ''}`}>
      <div className="search-bar-v9">
        <Search size={18} className="s-icon" />
        <input 
          type="text" 
          placeholder="Hunting for burgers or fries?" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
        />
        {query && <X size={18} className="clear-btn" onClick={() => setQuery("")} />}
      </div>

      {isFocused && (results.length > 0 || query !== "") && (
        <div className="search-results-v9">
          {results.length > 0 ? (
            results.map((item) => (
              <Link 
                key={item.id} 
                to={`/menu/${item.category}`} 
                className="result-item flex align-center gap-15"
                onClick={() => setIsFocused(false)}
              >
                <img src={item.img} alt={item.name} className="res-img" />
                <div>
                   <h4>{item.name}</h4>
                   <span>in {item.category.toUpperCase()}</span>
                </div>
              </Link>
            ))
          ) : (
            <div className="no-result">No legends found. Try another hunt!</div>
          )}
        </div>
      )}

      {isFocused && <div className="search-overlay" onClick={() => setIsFocused(false)}></div>}

      <style jsx>{`
        .search-wrapper-v9 { position: relative; z-index: 50; }
        .search-bar-v9 { 
          display: flex; 
          align-items: center; 
          background: #f5f5f5; 
          padding: 0 15px; 
          border-radius: 12px; 
          width: 350px; 
          height: 44px; 
          border: 1px solid #eee; 
          transition: 0.3s;
        }
        .search-wrapper-v9.active .search-bar-v9 { 
          background: #fff; 
          border-color: var(--primary); 
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .s-icon { color: #888; margin-right: 12px; }
        input { 
          background: transparent; 
          border: none; 
          outline: none; 
          flex: 1; 
          font-size: 0.9rem; 
          font-weight: 600; 
          color: #333;
        }
        .clear-btn { color: #bbb; cursor: pointer; }

        .search-results-v9 { 
          position: absolute; 
          top: 110%; 
          left: 0; 
          width: 100%; 
          background: #fff; 
          border-radius: 15px; 
          box-shadow: 0 20px 50px rgba(0,0,0,0.15); 
          overflow: hidden; 
          animation: slideUp 0.3s ease;
          z-index: 100;
        }
        @keyframes slideUp { from { transform: translateY(10px); opacity: 0; } }

        .result-item { padding: 15px; text-decoration: none; border-bottom: 1px solid #f9f9f9; transition: 0.2s; }
        .result-item:hover { background: #fffcf0; }
        .res-img { width: 50px; height: 50px; border-radius: 8px; object-fit: cover; }
        .result-item h4 { font-size: 0.95rem; color: #111; margin: 0; }
        .result-item span { font-size: 0.7rem; color: var(--primary-dark); font-weight: 800; }
        .no-result { padding: 20px; color: #888; text-align: center; font-size: 0.9rem; }

        .search-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.2); z-index: -1; }
      `}</style>
    </div>
  );
};

const Header = ({ cartCount }) => {
  const location = useLocation();
  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navItems = [
    { label: 'MENU', path: '/', hasChevron: true },
    { label: 'DEALS', path: '/deals' },
    { label: 'CATERING', path: '/catering' },
    { label: 'OUR STORY', path: '/our-story' },
  ];

  return (
    <header className="dual-row-header">
      <div className="header-row-1">
        <div className="container-wide flex justify-between align-center">
          <Link to="/" className="lion-brand-left flex align-center gap-15">
            <img src={lionLogo} alt="Lion Logo" className="brand-logo-img" />
          </Link>
          <div className="brand-center-v7">
             <Link to="/" className="brand-stack-v7">
                <h1 className="brand-name-v7">LC<span className="sup">2</span></h1>
                <span className="brand-tag-v7">ROAR WITH FLAVOUR</span>
             </Link>
          </div>
          <div className="brand-right-v7 flex align-center gap-20">
             <a href="https://www.google.com/maps/search/KFC/@28.6139,77.2090,13z" target="_blank" rel="noreferrer" className="util-link">
                <MapPin size={18} /> <span>FIND LION</span>
              </a>
             <div className="v-divider"></div>
             <Link to="/join-pride" className="util-link">
                <User size={18} /> <span>THE PRIDE</span>
             </Link>
          </div>
        </div>
      </div>

      <div className="header-row-2">
        <div className="container-wide flex justify-between align-center">
          <nav className="nav-links-v7 flex gap-30">
             {navItems.map((item) => (
               <Link key={item.label} to={item.path} className={`main-nav-item ${isActive(item.path) ? 'active' : 'inactive'}`}>
                 <span>{item.label}</span> {item.hasChevron && <ChevronDown size={14} />}
               </Link>
             ))}
          </nav>
          <div className="action-group-v7 flex align-center gap-20">
             <ReactiveSearch />
             <Link to="/cart" className="cart-action-v7">
                <div className="cart-icon-box">
                   <ShoppingCart size={22} />
                   {cartCount > 0 && <span className="cart-count-v7">{cartCount}</span>}
                </div>
                <span className="cart-label-v7">ROAR CART</span>
             </Link>
             <Link to="/join-pride" className="btn-join-v7">JOIN PRIDE</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .dual-row-header { position: sticky; top: 0; z-index: 1000; background: #fff; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
        .container-wide { max-width: 1600px; margin: 0 auto; width: 100%; padding: 0 30px; }
        .flex { display: flex; }
        .justify-between { justify-content: space-between; }
        .align-center { align-items: center; }
        .gap-15 { gap: 15px; }
        .gap-20 { gap: 20px; }
        .gap-30 { gap: 30px; }

        .header-row-1 { height: 90px; border-bottom: 1px solid #f0f0f0; }
        .brand-logo-img { height: 70px; width: auto; transition: 0.3s; }
        .brand-name-v7 { font-family: var(--font-heading); font-size: 3.5rem; color: var(--secondary); line-height: 0.8; margin: 0; }
        .sup { font-size: 0.5em; vertical-align: super; }
        .brand-tag-v7 { font-family: var(--font-heading); font-size: 0.8rem; color: var(--primary); letter-spacing: 5px; font-weight: 800; display: block; text-align: center; }

        .util-link { display: flex; align-items: center; gap: 8px; color: #666; font-weight: 800; font-size: 0.75rem; text-decoration: none; transition: 0.3s; text-transform: uppercase; }
        .v-divider { width: 1px; height: 20px; background: #ddd; }

        .header-row-2 { background: #fff; height: 70px; }
        .nav-links-v7 .main-nav-item { font-weight: 900; font-size: 0.9rem; text-transform: uppercase; text-decoration: none; display: flex; align-items: center; gap: 6px; transition: 0.3s; position: relative; }
        
        .nav-links-v7 .main-nav-item.active { color: var(--primary); }
        .nav-links-v7 .main-nav-item.active span { border-bottom: 3px solid var(--primary); }
        .nav-links-v7 .main-nav-item.inactive { color: #000; }
        .nav-links-v7 .main-nav-item:hover { color: var(--primary); }

        .cart-action-v7 { display: flex; align-items: center; gap: 12px; text-decoration: none; color: #111; background: #fafafa; padding: 10px 15px; border-radius: 8px; transition: 0.3s; }
        .cart-icon-box { position: relative; }
        .cart-count-v7 { position: absolute; top: -8px; right: -8px; background: var(--primary); color: var(--secondary); font-size: 0.65rem; font-weight: 900; width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; border-radius: 50%; border: 2px solid #fff; }
        .cart-label-v7 { font-weight: 900; font-size: 0.75rem; color: var(--secondary); }

        .btn-join-v7 { background: var(--secondary); color: var(--primary); padding: 12px 24px; border-radius: 8px; font-weight: 900; font-size: 0.8rem; text-decoration: none; transition: 0.3s; border: 2px solid var(--secondary); }
      `}</style>
    </header>
  );
};

export default Header;
