import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, Calendar, Truck, Check } from 'lucide-react';

const cateringDeals = [
  { id: 'c1', name: 'The Pride Party Pack', serves: '15-20 People', price: 8999, desc: '50pcs Crispy Chicken, 20 Mini Burgers, 4 Ultra Fries, 10 Dips, 4L Lion Dew.', img: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800' },
  { id: 'c2', name: 'Corporate Roar Box', serves: '10-12 People', price: 5499, desc: '30pcs Hot Wings, 12 Zinger Fillets, 2 Large Salads, 12 Choco Muffins.', img: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800' },
  { id: 'c3', name: 'Jungle Feast Platter', serves: '30+ People', price: 14999, desc: '100pcs Mixed Chicken, 30 Roar Wings, 6 Large Fries, 20 Dips, Unlimited Roar.', img: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&q=80&w=800' },
];

const CateringPage = ({ addToCart }) => {
  const navigate = useNavigate();

  const handleBook = (deal) => {
    addToCart({ ...deal, id: deal.id, name: deal.name, price: deal.price });
    navigate('/cart');
  };

  return (
    <div className="catering-page">
      <div className="catering-hero">
        <div className="container py-100 text-center">
          <h1 className="brand-font display-1">HOST A LEGENDARY ROAR</h1>
          <p>From corporate hunts to birthday prides, we bring the crunch to you.</p>
          <div className="catering-features flex justify-center gap-40 mt-50">
             <div className="feat flex flex-column align-center">
                <Users size={40} color="#FFC107" />
                <h4>Bulk Orders</h4>
             </div>
             <div className="feat flex flex-column align-center">
                <Truck size={40} color="#FFC107" />
                <h4>Jungle Delivery</h4>
             </div>
             <div className="feat flex flex-column align-center">
                <Calendar size={40} color="#FFC107" />
                <h4>Event Booking</h4>
             </div>
          </div>
        </div>
      </div>

      <div className="container py-80">
        <div className="cat-grid">
           {cateringDeals.map(deal => (
             <div key={deal.id} className="cat-card">
                <div className="cat-img">
                   <img src={deal.img} alt={deal.name} />
                   <div className="cat-tag">{deal.serves}</div>
                </div>
                <div className="cat-body">
                   <h3>{deal.name}</h3>
                   <p>{deal.desc}</p>
                   <ul>
                      <li><Check size={14} /> Freshly Prepared</li>
                      <li><Check size={14} /> Custom Branding Available</li>
                      <li><Check size={14} /> On-site Live Frying (Optional)</li>
                   </ul>
                   <div className="cat-footer flex justify-between align-center">
                      <span className="cat-price">₹{deal.price}</span>
                      <button className="book-btn" onClick={() => handleBook(deal)}>Book Platter</button>
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>

      <style jsx>{`
        .catering-page { background: #fff; min-height: 100vh; }
        .catering-hero { background: #111; color: #fff; border-bottom: 5px solid var(--primary); }
        .display-1 { font-size: 5rem; color: var(--primary); margin-bottom: 20px; }
        .catering-hero p { font-size: 1.5rem; opacity: 0.6; }
        
        .cat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 40px; }
        .cat-card { border-radius: 20px; overflow: hidden; border: 1px solid #eee; background: #fff; transition: 0.3s; }
        .cat-card:hover { transform: translateY(-10px); box-shadow: 0 30px 60px rgba(0,0,0,0.1); border-color: var(--primary); }
        
        .cat-img { height: 300px; position: relative; }
        .cat-img img { width: 100%; height: 100%; object-fit: cover; }
        .cat-tag { position: absolute; top: 20px; right: 20px; background: var(--primary); color: #000; font-weight: 900; padding: 6px 15px; border-radius: 8px; font-size: 0.8rem; }
        
        .cat-body { padding: 40px; }
        .cat-body h3 { font-size: 2rem; margin-bottom: 15px; color: #111; }
        .cat-body p { color: #666; font-size: 1.1rem; margin-bottom: 25px; line-height: 1.6; }
        
        ul { margin-bottom: 30px; }
        ul li { display: flex; align-items: center; gap: 10px; font-size: 0.9rem; color: #444; margin-bottom: 10px; font-weight: 600; }
        
        .cat-price { font-size: 2.2rem; font-weight: 900; color: #111; }
        .book-btn { background: var(--secondary); color: var(--primary); border: none; padding: 15px 35px; border-radius: 12px; font-weight: 900; cursor: pointer; text-transform: uppercase; font-size: 0.9rem; }
        
        @media (max-width: 768px) {
          .display-1 { font-size: 3rem; }
          .cat-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default CateringPage;
