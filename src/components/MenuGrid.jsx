import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import wingsImg from '../assets/images/wings.png';
import bucketImg from '../assets/images/hero_chicken.png';
import burgerImg from '../assets/images/burger_cat.png';
import sidesImg from '../assets/images/sides.png';
import bevImg from '../assets/images/beverages.png';
import dessertImg from '../assets/images/desserts.png';

const categories = [
  { id: 'buckets', name: 'Buckets', image: bucketImg, desc: 'Signature extra crispy family collection.' },
  { id: 'lion-burgers', name: 'Lion Burgers', image: burgerImg, desc: 'King size fillets with legendary roar spice.' },
  { id: 'roar-wings', name: 'Roar Wings', image: wingsImg, desc: 'Spiced and deep-fried for maximum bite.' },
  { id: 'desi-sides', name: 'Desi Sides', image: sidesImg, desc: 'Peri-peri fries and golden masala delights.' },
  { id: 'beverages', name: 'Beverages', image: bevImg, desc: 'Chilled drinks to tame the crispy heat.' },
  { id: 'sweets', name: 'Snacks & Sweets', image: dessertImg, desc: 'The perfect sweet finish to your feast.' },
];

const MenuGrid = () => {
  return (
    <section className="menu-grid-restore">
      <div className="container-v6">
        <div className="section-head-v6 text-center">
          <h2 className="brand-font-v6">THE PRIDE'S SELECTION</h2>
          <p className="subtitle-v6">6 LEGENDARY CATEGORIES</p>
        </div>

        <div className="grid-layout-v6">
          {categories.map((cat) => (
            <Link to={`/menu/${cat.id}`} key={cat.id} className="category-item-v6">
              <div className="card-face-v6">
                <div className="image-box-v6">
                  <img src={cat.image} alt={cat.name} />
                  <div className="action-tag">Check out <ArrowRight size={14} /></div>
                </div>
                <div className="info-box-v6">
                  <h3>{cat.name}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        .menu-grid-restore { padding: 80px 0; background: #fff; width: 100%; }
        .container-v6 { max-width: 1400px; margin: 0 auto; padding: 0 40px; }
        .section-head-v6 { margin-bottom: 60px; }
        
        .brand-font-v6 { font-size: 5rem; color: var(--secondary); margin-bottom: 5px; letter-spacing: -2px; }
        .subtitle-v6 { letter-spacing: 10px; font-weight: 800; color: var(--primary); text-transform: uppercase; font-size: 0.9rem; }

        .grid-layout-v6 { 
          display: grid; 
          grid-template-columns: repeat(3, 1fr); 
          gap: 30px; 
          width: 100%; 
        }

        .category-item-v6 { width: 100%; text-decoration: none; }
        
        .card-face-v6 { 
          background: #111; 
          overflow: hidden; 
          border-radius: 20px; 
          height: 100%; 
          display: flex; 
          flex-direction: column; 
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); 
          border: 1px solid #222;
        }

        .card-face-v6:hover { 
          transform: translateY(-10px); 
          box-shadow: 0 30px 60px rgba(0,0,0,0.3);
          border-color: var(--primary);
        }

        .image-box-v6 { position: relative; height: 380px; width: 100%; overflow: hidden; }
        .image-box-v6 img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.8s ease; }
        
        .card-face-v6:hover .image-box-v6 img { transform: scale(1.1); }
        
        .action-tag { 
          position: absolute; 
          bottom: 25px; 
          right: 25px; 
          background: var(--primary); 
          color: var(--secondary); 
          padding: 10px 20px; 
          border-radius: 50px; 
          font-weight: 900; 
          font-size: 0.75rem; 
          text-transform: uppercase; 
          display: flex; 
          align-items: center; 
          gap: 8px; 
          transform: translateY(15px); 
          opacity: 0; 
          transition: all 0.3s ease; 
        }
        
        .card-face-v6:hover .action-tag { transform: translateY(0); opacity: 1; }

        .info-box-v6 { padding: 30px; text-align: left; background: #111; color: #fff; }
        .info-box-v6 h3 { font-family: var(--font-heading); font-size: 2.5rem; margin: 0; letter-spacing: 1px; }

        @media (max-width: 1200px) {
          .grid-layout-v6 { grid-template-columns: repeat(2, 1fr); }
          .brand-font-v6 { font-size: 3.5rem; }
        }

        @media (max-width: 768px) {
          .grid-layout-v6 { grid-template-columns: 1fr; }
          .image-box-v6 { height: 280px; }
        }
      `}</style>
    </section>
  );
};

export default MenuGrid;
