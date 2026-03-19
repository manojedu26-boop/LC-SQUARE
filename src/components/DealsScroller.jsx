import React from 'react';
import dealBundle from '../assets/images/deal_bundle.png';
import dealMidnight from '../assets/images/deal_midnight.png';
import wingsImg from '../assets/images/wings.png';
import heroImg from '../assets/images/hero_chicken.png';

const deals = [
  { id: 1, title: 'King Pride Box', desc: 'Bucket + Burger + Fries + Drink', price: '₹499', originalPrice: '₹650', image: dealBundle },
  { id: 2, name: 'Midnight Roar', desc: '10pc Wings + Dip', price: '₹349', originalPrice: '449', image: dealMidnight },
  { id: 3, name: 'Lunch Legend', desc: 'Zinger + Fries + Drink', price: '₹229', originalPrice: '399', image: heroImg },
  { id: 4, name: 'Wing Wednesday', desc: 'Flat 50% Off on Wings', price: '₹199', originalPrice: '399', image: wingsImg },
];

const DealsScroller = () => {
  return (
    <section className="deals-section-final">
      <div className="container">
        <div className="section-head-final">
          <h2 className="brand-font">DEALS OF THE DAY</h2>
          <div className="d-divider"></div>
        </div>

        <div className="d-track-outer">
          <div className="d-track-inner">
            {[...deals, ...deals].map((deal, i) => (
              <div key={`${deal.id}-${i}`} className="d-card">
                <div className="d-img-box">
                  <img src={deal.image} alt={deal.title || deal.name} />
                  <div className="d-badge">LIMITED</div>
                </div>
                <div className="d-info">
                  <h3>{deal.title || deal.name}</h3>
                  <div className="d-bottom">
                    <div className="d-price-box">
                       {deal.originalPrice && <span className="d-old-price">₹{deal.originalPrice.replace('₹','')}</span>}
                       <span className="d-price">{deal.price}</span>
                    </div>
                    <button className="claim-btn-final">Get Deal</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .deals-section-final {
          padding: 40px 0; /* Tightened */
          background: #111;
          width: 100%;
          overflow: hidden;
        }

        .section-head-final {
          text-align: center;
          margin-bottom: 30px;
        }

        h2 { font-size: 3rem; color: #fff; margin-bottom: 8px; }
        .d-divider { width: 60px; height: 3px; background: #E4002B; margin: 0 auto; }

        .d-track-outer { width: 100%; padding: 20px 0; }
        .d-track-inner { display: flex; gap: 24px; animation: slideDeals 30s linear infinite; width: max-content; }

        .d-card {
          flex: 0 0 320px;
          background: #fff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .d-img-box { height: 180px; position: relative; }
        .d-img-box img { width: 100%; height: 100%; object-fit: cover; }
        .d-badge { position: absolute; top: 12px; right: 12px; background: #E4002B; color: #fff; padding: 4px 10px; font-size: 0.65rem; font-weight: 800; border-radius: 4px; }

        .d-info { padding: 20px; }
        .d-info h3 { font-size: 1.3rem; font-weight: 800; margin-bottom: 15px; color: #111; }
        .d-bottom { display: flex; justify-content: space-between; align-items: center; }

        .d-price-box { display: flex; align-items: baseline; gap: 8px; }
        .d-old-price { font-size: 0.9rem; color: #888; text-decoration: line-through; font-weight: 600; }
        .d-price { font-size: 1.5rem; font-weight: 900; color: #E4002B; }
        .claim-btn-final { background: #E4002B; color: #fff; border: none; padding: 10px 20px; font-weight: 800; cursor: pointer; text-transform: uppercase; border-radius: 4px; font-size: 0.8rem; }

        @keyframes slideDeals {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @media (max-width: 768px) {
          h2 { font-size: 2.2rem; }
          .d-card { flex: 0 0 280px; }
        }
      `}</style>
    </section>
  );
};

export default DealsScroller;
