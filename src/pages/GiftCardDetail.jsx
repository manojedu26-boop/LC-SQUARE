import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Gift, ArrowLeft, Check, Smartphone, Zap, Shield } from 'lucide-react';

const tierData = {
  'starter': {
    name: 'Cub Starter',
    price: 500,
    color: '#888',
    benefit: 'Perfect for a solo hunt. Good for 2 Zinger Burgers + Drinks.',
    features: ['Instant Activation', 'App Exclusive', 'Shareable Code']
  },
  'gold': {
    name: 'Pride Gold',
    price: 2000,
    color: '#FFC107',
    benefit: 'The roar of the pride. Best for family feasts and small parties.',
    features: ['10% Bonus Value', 'Priority Support', 'No Expiry', 'Physical Card Option']
  },
  'legend': {
    name: 'Alpha Legend',
    price: 5000,
    color: '#FF4500',
    benefit: 'The king of the jungle. For legendary celebrations and bulk feasting.',
    features: ['15% Bonus Value', 'VIP Seating Priority', 'Early Access to New Deals', 'Exclusive Merch Access']
  }
};

const GiftCardDetail = () => {
  const { tier } = useParams();
  const data = tierData[tier] || tierData['starter'];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="gc-detail-page">
      <div className="gc-detail-hero" style={{ '--tier-color': data.color }}>
        <div className="container py-80">
          <Link to="/gift-cards" className="back-btn"><ArrowLeft size={16} /> Back to Cards</Link>
          <div className="flex align-center gap-60 mt-40 detail-layout">
            <div className="detail-visual">
               <div className="promo-card-v2" style={{ background: `linear-gradient(135deg, ${data.color}, #111)` }}>
                  <div className="card-top">LC<span>2</span></div>
                  <div className="card-mid">
                     <Gift size={60} color="#fff" strokeWidth={1} />
                  </div>
                  <div className="card-bottom">
                     <p>{data.name} TIER</p>
                     <h3>₹{data.price}</h3>
                  </div>
               </div>
            </div>
            
            <div className="detail-content">
               <h1 className="brand-font">{data.name.toUpperCase()}</h1>
               <p className="benefit-text">{data.benefit}</p>
               
               <div className="features-list-v2 mt-40">
                  {data.features.map(f => (
                    <div key={f} className="f-item-v2 flex align-center gap-15">
                       <Check size={20} color={data.color} />
                       <span>{f}</span>
                    </div>
                  ))}
               </div>

               <div className="purchase-actions mt-50 flex gap-20">
                  <button className="buy-btn" style={{ background: data.color, color: tier === 'gold' ? '#000' : '#fff' }}>
                    REDEEM NOW
                  </button>
                  <button className="check-btn">CHECK BALANCE</button>
               </div>
               
               <div className="trust-footer mt-40 flex gap-30">
                  <div className="trust-item"><Shield size={16} /> Secured by Pride</div>
                  <div className="trust-item"><Zap size={16} /> Instant Send</div>
                  <div className="trust-item"><Smartphone size={16} /> App Integrated</div>
               </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .gc-detail-page { background: #000; min-height: 100vh; color: #fff; }
        .back-btn { display: inline-flex; align-items: center; gap: 8px; color: #888; text-decoration: none; font-weight: 800; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px; }
        .back-btn:hover { color: #fff; }
        
        .promo-card-v2 { width: 450px; height: 280px; border-radius: 25px; padding: 40px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 30px 60px rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.1); }
        .card-top { font-family: var(--font-heading); font-size: 2.5rem; font-weight: 900; }
        .card-top span { color: var(--primary); font-size: 1rem; vertical-align: super; }
        .card-bottom p { opacity: 0.6; font-size: 0.8rem; letter-spacing: 2px; }
        .card-bottom h3 { font-size: 3rem; font-weight: 900; }
        .card-mid { display: flex; justify-content: center; }

        .detail-content h1 { font-size: 4rem; color: var(--tier-color); margin-bottom: 20px; }
        .benefit-text { font-size: 1.3rem; color: #aaa; line-height: 1.6; max-width: 600px; }
        
        .f-item-v2 { margin-bottom: 15px; font-weight: 700; font-size: 1.1rem; }
        
        .buy-btn { flex: 1; border: none; padding: 20px; border-radius: 12px; font-weight: 900; font-size: 1rem; cursor: pointer; transition: 0.3s; }
        .buy-btn:hover { transform: translateY(-3px); filter: brightness(1.2); }
        .check-btn { flex: 1; background: #222; border: 1px solid #333; color: #fff; padding: 20px; border-radius: 12px; font-weight: 900; font-size: 1rem; cursor: pointer; transition: 0.3s; }
        .check-btn:hover { background: #333; }
        
        .trust-item { font-size: 0.8rem; color: #666; font-weight: 800; text-transform: uppercase; display: flex; align-items: center; gap: 8px; }

        @media (max-width: 1100px) {
          .detail-layout { flex-direction: column; text-align: center; }
          .promo-card-v2 { width: 100%; max-width: 400px; margin: 0 auto; }
          .purchase-actions { flex-direction: column; }
          .f-item-v2, .trust-footer { justify-content: center; }
        }
      `}</style>
    </div>
  );
};

export default GiftCardDetail;
