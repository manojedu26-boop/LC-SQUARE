import React, { useState } from 'react';
import textureMacro from '../assets/images/texture_macro.png';

const CrispyMeter = () => {
  const [level, setLevel] = useState(85);

  return (
    <section className="crispy-meter-section">
      <div className="container flex align-center">
        <div className="meter-image">
          <img src={textureMacro} alt="Crispy Texture Macro" className={level > 90 ? 'super-crisp' : ''} />
          <div className="zoom-circle" style={{ 
            boxShadow: `0 0 ${level / 2}px var(--primary)`,
            transform: `scale(${1 + (level - 85) / 100})`
          }}></div>
        </div>
        
        <div className="meter-content">
          <h2 className="brand-font">THE CRISPY METER</h2>
          <p>We don't just fry chicken; we engineer a masterpiece of acoustics. Use the slider to explore the crunch levels of our signature coating.</p>
          
          <div className="meter-control">
            <div className="meter-labels flex justify-between">
              <span>Classic</span>
              <span className="current-level">{level}% CRUNCH</span>
              <span>Legendary</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={level} 
              onChange={(e) => setLevel(e.target.value)} 
              className="slider"
            />
          </div>

          <div className="meter-specs grid">
            <div className="spec">
              <h4>Acoustics</h4>
              <p>{level > 80 ? 'Decibel Defying' : 'Soft Snap'}</p>
            </div>
            <div className="spec">
              <h4>Breding</h4>
              <p>{level > 80 ? 'Double Dredged' : 'Light Dust'}</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .crispy-meter-section {
          padding: 50px 0;
          background: var(--secondary);
          color: var(--text-white);
        }

        .container {
          gap: 80px;
        }

        .meter-image {
          flex: 1;
          position: relative;
          height: 500px;
          border-radius: 30px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.1);
        }

        .meter-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: filter 0.3s ease;
        }

        .super-crisp {
          filter: contrast(1.2) saturate(1.1);
        }

        .zoom-circle {
          position: absolute;
          top: 50%;
          left: 50%;
          margin: -100px 0 0 -100px;
          width: 200px;
          height: 200px;
          border: 3px solid var(--primary);
          border-radius: 50%;
          pointer-events: none;
          transition: all 0.2s ease;
        }

        .meter-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        h2 {
          font-size: 3.5rem;
          color: var(--primary);
        }

        p {
          opacity: 0.8;
          font-size: 1.2rem;
        }

        .meter-control {
          background: rgba(255,255,255,0.05);
          padding: 30px;
          border-radius: 20px;
          width: 100%;
        }

        .meter-labels {
          font-weight: 800;
          text-transform: uppercase;
          margin-bottom: 20px;
          font-size: 0.9rem;
        }

        .current-level {
          color: var(--primary);
          font-size: 1.2rem;
        }

        .slider {
          -webkit-appearance: none;
          width: 100%;
          height: 6px;
          background: #333;
          border-radius: 5px;
          outline: none;
        }

        .slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 25px;
          height: 25px;
          background: var(--primary);
          cursor: pointer;
          border-radius: 50%;
          border: 4px solid var(--secondary);
          box-shadow: 0 0 15px var(--primary);
        }

        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .spec {
          background: rgba(255,255,255,0.05);
          padding: 15px 20px;
          border-left: 4px solid var(--primary);
        }

        .spec h4 {
          font-size: 0.8rem;
          opacity: 0.6;
          margin-bottom: 5px;
        }

        .spec p {
          opacity: 1;
          font-weight: 800;
          font-size: 1rem;
        }

        @media (max-width: 900px) {
          .container { flex-direction: column; gap: 40px; }
          .meter-image { height: 300px; width: 100%; }
        }
      `}</style>
    </section>
  );
};

export default CrispyMeter;
