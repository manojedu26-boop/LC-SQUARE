import React from 'react';
import { Gift, Wallet, Award, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

const GiftCard = ({ amount, color, title, tier }) => {
  return (
    <Link to={`/gift-cards/${tier}`} className="gift-card-3d" style={{ '--card-color': color }}>
      <div className="card-inner">
        <div className="card-front">
          <div className="card-logo">LC<span>2</span></div>
          <div className="card-details">
            <p>{title}</p>
            <h3>₹{amount}</h3>
          </div>
          <div className="chip"></div>
        </div>
      </div>
      <style jsx>{`
        .gift-card-3d { 
          width: 320px; 
          height: 200px; 
          perspective: 1000px; 
          cursor: pointer;
          text-decoration: none;
        }
        .card-inner {
          width: 100%;
          height: 100%;
          transition: transform 0.6s;
          transform-style: preserve-3d;
          position: relative;
        }
        .gift-card-3d:hover .card-inner {
          transform: rotateY(10deg) rotateX(10deg) scale(1.05);
        }
        .card-front {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          background: linear-gradient(135deg, var(--card-color), #222);
          border-radius: 15px;
          padding: 25px;
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: 0 15px 35px rgba(0,0,0,0.4);
          border: 1px solid rgba(255,255,255,0.1);
        }
        .card-logo { font-family: var(--font-heading); font-size: 2rem; font-weight: 900; }
        .card-logo span { font-size: 1rem; vertical-align: super; color: var(--primary); }
        .card-details p { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 2px; opacity: 0.7; margin-bottom: 5px; }
        .card-details h3 { font-size: 2.2rem; font-weight: 900; }
        .chip { width: 40px; height: 30px; background: linear-gradient(135deg, #ffd700, #b8860b); border-radius: 5px; position: absolute; top: 80px; left: 25px; }
      `}</style>
    </Link>
  );
};

const GiftCards = () => {
  return (
    <div className="gift-cards-page">
      <div className="gc-hero">
        <div className="container py-80 text-center">
          <h1 className="brand-font display-1">GIVE THE GIFT OF ROAR</h1>
          <p className="subtitle">The perfect treat for your Pride. Exclusive LC² Gift Cards.</p>
        </div>
      </div>

      <div className="container py-80">
        <div className="gc-grid flex flex-wrap justify-center gap-40">
           <GiftCard amount="500" color="#888" title="Cub Starter" tier="starter" />
           <GiftCard amount="2000" color="#FFC107" title="Pride Gold" tier="gold" />
           <GiftCard amount="5000" color="#FF4500" title="Alpha Legend" tier="legend" />
        </div>

        <div className="gc-features mt-100 grid-3">
           <div className="gc-feat-box">
              <Gift size={40} color="#FFC107" />
              <h3>Instant Delivery</h3>
              <p>Email your gift card immediately to that special person.</p>
           </div>
           <div className="gc-feat-box">
              <Wallet size={40} color="#FFC107" />
              <h3>No Expiry</h3>
              <p>Your roar-budget stays fresh forever. Use it anytime.</p>
           </div>
           <div className="gc-feat-box">
              <Award size={40} color="#FFC107" />
              <h3>Exclusive Perks</h3>
              <p>Gift card holders get early access to Legend Deals.</p>
           </div>
        </div>

        <div className="gc-cta-box mt-80 text-center">
           <h2>HAVE A PHYSICAL CARD?</h2>
           <div className="flex justify-center gap-20 mt-30">
              <button className="btn-p">Check Balance</button>
              <button className="btn-o">Redeem Now</button>
           </div>
        </div>
      </div>

      <style jsx>{`
        .gift-cards-page { background: #111; color: #fff; min-height: 100vh; }
        .gc-hero { background: radial-gradient(circle at center, #222 0%, #000 100%); border-bottom: 2px solid var(--primary); }
        .display-1 { font-size: 5.5rem; color: var(--primary); margin-bottom: 20px; text-shadow: 0 0 20px rgba(255,193,7,0.3); }
        .subtitle { font-size: 1.4rem; color: #888; letter-spacing: 1px; }
        
        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
        .gc-feat-box { background: #1a1a1a; padding: 40px; border-radius: 20px; text-align: center; border: 1px solid #333; transition: 0.3s; }
        .gc-feat-box:hover { transform: translateY(-10px); border-color: var(--primary); background: #222; }
        .gc-feat-box h3 { margin: 20px 0 10px; font-size: 1.5rem; color: #fff; }
        .gc-feat-box p { font-size: 0.9rem; color: #777; line-height: 1.6; }

        .btn-p { background: var(--primary); color: #000; padding: 15px 40px; border-radius: 50px; font-weight: 900; border: none; cursor: pointer; text-transform: uppercase; font-size: 0.9rem; }
        .btn-o { background: transparent; color: var(--primary); border: 2px solid var(--primary); padding: 13px 38px; border-radius: 50px; font-weight: 900; cursor: pointer; text-transform: uppercase; font-size: 0.9rem; }

        @media (max-width: 900px) {
          .grid-3 { grid-template-columns: 1fr; }
          .display-1 { font-size: 3.5rem; }
        }
      `}</style>
    </div>
  );
};

export default GiftCards;
