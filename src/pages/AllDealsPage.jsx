import React from 'react';
import { useNavigate } from 'react-router-dom';
import dealBundle from '../assets/images/deal_bundle.png';
import dealMidnight from '../assets/images/deal_midnight.png';
import wingsImg from '../assets/images/wings.png';
import heroImg from '../assets/images/hero_chicken.png';

const allDeals = [
  { id: 'd1', name: 'King Pride Box', desc: 'Bucket + Burger + Fries + Drink. The complete throne feast.', price: 499, originalPrice: 699, image: dealBundle, category: 'burgers' },
  { id: 'd2', name: 'Midnight Roar', desc: '10pc Wings + Dip. For those late-night hunters.', price: 349, originalPrice: 499, image: dealMidnight, category: 'wings' },
  { id: 'd3', name: 'Lunch Legend', desc: 'Classic Zinger + Fries + Drink. Quick bite, heavy punch.', price: 229, originalPrice: 349, image: heroImg, category: 'burgers' },
  { id: 'd4', name: 'Wing Wednesday', desc: 'Flat 50% Off on all chicken wings. All day long.', price: 199, originalPrice: 399, image: wingsImg, category: 'wings' },
  { id: 'd5', name: 'Student Stalk', desc: 'Double Patty Burger + Drink at a special student price.', price: 149, originalPrice: 249, image: dealBundle, category: 'burgers' },
  { id: 'd6', name: 'Early Bird Pride', desc: 'Breakfast muffins and golden coffee.', price: 129, originalPrice: 199, image: heroImg, category: 'sweets' },
];

const AllDealsPage = ({ addToCart }) => {
  const navigate = useNavigate();

  const handleClaim = (deal) => {
    addToCart(deal);
    navigate('/cart');
  };

  return (
    <div className="all-deals-wrapper">
      <div className="deals-banner">
        <div className="container">
          <h1 className="brand-font">ALL LEGENDARY DEALS</h1>
          <p>The best prices in the jungle, updated daily.</p>
        </div>
      </div>

      <div className="deals-list container">
        {allDeals.map((deal) => (
          <div key={deal.id} className="deal-row-card flex align-center">
            <div className="deal-img-box">
              <img src={deal.image} alt={deal.name} />
              <div className="promo-tag">LIMITED</div>
            </div>
            <div className="deal-content-box flex justify-between align-center">
              <div>
                <h2>{deal.name}</h2>
                <p>{deal.desc}</p>
                <div className="price-stack">
                   <span className="old-price">₹{deal.originalPrice}</span>
                   <span className="price-tag">₹{deal.price}</span>
                </div>
              </div>
              <button className="claim-btn" onClick={() => handleClaim(deal)}>GET THE COMBO</button>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .all-deals-wrapper { background: #fff; min-height: 100vh; }
        .deals-banner { background: #111; color: #E4002B; padding: 80px 0; text-align: center; border-bottom: 5px solid #E4002B; }
        .deals-banner h1 { font-size: 4.5rem; }
        .deals-banner p { color: #fff; opacity: 0.6; font-size: 1.1rem; margin-top: 10px; }

        .deals-list { padding: 80px 20px; display: flex; flex-direction: column; gap: 30px; }

        .deal-row-card { background: #fff; border-radius: 20px; overflow: hidden; border: 1px solid #eee; transition: 0.3s ease; }
        .deal-row-card:hover { transform: scale(1.02); box-shadow: 0 20px 40px rgba(0,0,0,0.05); border-color: #E4002B; }

        .deal-img-box { width: 350px; height: 250px; position: relative; flex-shrink: 0; }
        .deal-img-box img { width: 100%; height: 100%; object-fit: cover; }
        .promo-tag { position: absolute; top: 20px; left: 20px; background: #E4002B; color: #fff; font-weight: 800; padding: 4px 12px; border-radius: 4px; font-size: 0.8rem; }

        .deal-content-box { flex: 1; padding: 40px; }
        .deal-content-box h2 { font-size: 2rem; margin-bottom: 10px; color: #111; }
        .deal-content-box p { font-size: 1.1rem; color: #666; margin-bottom: 20px; max-width: 600px; }
        
        .price-stack { display: flex; align-items: center; gap: 15px; }
        .old-price { font-size: 1.2rem; text-decoration: line-through; color: #999; font-weight: 700; }
        .price-tag { font-size: 2rem; font-weight: 900; color: #E4002B; }

        .claim-btn { background: #E4002B; color: #fff; border: none; padding: 15px 35px; border-radius: 50px; font-weight: 800; cursor: pointer; text-transform: uppercase; font-size: 1rem; }
        .claim-btn:hover { background: #111; }

        @media (max-width: 900px) {
          .deal-row-card { flex-direction: column; }
          .deal-img-box { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default AllDealsPage;
