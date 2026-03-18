import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Info, CheckCircle, Flame } from 'lucide-react';
import { menuData } from '../data/menuData';

const CategoryPage = ({ addToCart }) => {
  const { id } = useParams();
  const data = menuData[id];
  const [toast, setToast] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = (item) => {
    addToCart({ ...item, category: id });
    setToast({ 
      msg: `Added ${item.name}!`, 
      complement: id === 'burgers' ? "Add Fries for ₹49?" : "Add a cold Lion Dew?" 
    });
    setTimeout(() => setToast(null), 3000);
  };

  if (!data) return <div className="container py-100">Category not found.</div>;

  return (
    <div className="category-page">
      <div className="cat-hero" style={{ background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${data.items[0].img}) center/cover` }}>
        <div className="container py-80 text-center">
           <Link to="/" className="back-link flex align-center gap-10 mb-20"><ArrowLeft size={16}/> Back to Menu</Link>
           <h1 className="brand-font display-1">{data.title}</h1>
           <p className="subtitle">{data.items.length} Options Available</p>
        </div>
      </div>

      <div className="container py-80">
        <div className="product-grid">
           {data.items.map(item => (
             <div key={item.id} className="menu-card-v8">
                <div className="card-media">
                   <img src={item.img} alt={item.name} />
                   <div className="price-pill">₹{item.price}</div>
                </div>
                <div className="card-content">
                   <div className="flex justify-between align-center mb-10">
                      <h3>{item.name}</h3>
                      <Flame size={16} color="#FF9800" />
                   </div>
                   <p>{item.desc}</p>
                   <button className="add-v8-btn" onClick={() => handleAddToCart(item)}>
                      <span>ADD TO BUCKET</span>
                      <ShoppingCart size={16} />
                   </button>
                </div>
             </div>
           ))}
        </div>
      </div>

      {toast && (
        <div className="roar-toast">
           <div className="flex align-center gap-15">
              <CheckCircle color="#4CAF50" />
              <div>
                <p><strong>{toast.msg}</strong></p>
                <p className="compliment">{toast.complement}</p>
              </div>
           </div>
        </div>
      )}

      <style jsx>{`
        .category-page { background: #fafafa; min-height: 100vh; }
        .cat-hero { color: #fff; border-bottom: 5px solid var(--primary); }
        .back-link { color: #fff; text-decoration: none; font-weight: 800; font-size: 0.8rem; text-transform: uppercase; }
        .display-1 { font-size: 5rem; color: var(--primary); }
        
        .product-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 30px; }
        .menu-card-v8 { background: #fff; border-radius: 20px; overflow: hidden; border: 1px solid #eee; transition: 0.3s; }
        .menu-card-v8:hover { transform: translateY(-10px); box-shadow: 0 20px 40px rgba(0,0,0,0.1); border-color: var(--primary); }
        
        .card-media { height: 250px; position: relative; }
        .card-media img { width: 100%; height: 100%; object-fit: cover; }
        .price-pill { position: absolute; bottom: 15px; right: 15px; background: #000; color: #fff; padding: 6px 15px; border-radius: 50px; font-weight: 900; border: 2px solid var(--primary); }
        
        .card-content { padding: 30px; }
        .card-content h3 { font-size: 1.4rem; font-weight: 900; margin: 0; }
        .card-content p { font-size: 0.95rem; color: #666; margin: 15px 0 25px; line-height: 1.5; height: 3em; overflow: hidden; }
        
        .add-v8-btn { width: 100%; background: var(--secondary); color: var(--primary); border: none; padding: 15px; border-radius: 12px; font-weight: 900; display: flex; align-items: center; justify-content: center; gap: 10px; cursor: pointer; transition: 0.3s; }
        .add-v8-btn:hover { background: #000; color: #fff; }

        .roar-toast { position: fixed; bottom: 30px; right: 30px; background: #fff; padding: 20px 30px; border-radius: 15px; box-shadow: 0 20px 50px rgba(0,0,0,0.2); border-left: 5px solid #4CAF50; z-index: 5000; }
        .compliment { font-size: 0.8rem; color: #888; }
      `}</style>
    </div>
  );
};

export default CategoryPage;
