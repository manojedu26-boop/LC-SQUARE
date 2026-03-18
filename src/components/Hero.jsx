import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, Star, Flame, Zap, CheckCircle, Trophy } from 'lucide-react';
import gsap from 'gsap';
import heroImg from '../assets/images/hero_chicken.png'; // Reusing high-res asset

const CountdownTimer = () => {
  const [time, setTime] = useState({ minutes: 14, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { minutes: prev.minutes - 1, seconds: 59 };
        return { minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const format = (num) => String(num).padStart(2, '0');

  return (
    <div className="countdown-box flex align-center gap-10">
      <div className="flip-card">{format(time.minutes).split('')[0]}</div>
      <div className="flip-card">{format(time.minutes).split('')[1]}</div>
      <span className="sep">:</span>
      <div className="flip-card">{format(time.seconds).split('')[0]}</div>
      <div className="flip-card">{format(time.seconds).split('')[1]}</div>
      <style jsx>{`
        .countdown-box { margin-left: 15px; }
        .flip-card { background: #000; color: #FFC107; padding: 4px 8px; border-radius: 4px; font-weight: 900; font-size: 1.2rem; border: 1px solid rgba(255,193,7,0.3); }
        .sep { font-weight: 900; color: #FFC107; }
      `}</style>
    </div>
  );
};

const OrderTicker = () => {
  const [order, setOrder] = useState("Rahul from Bandra just ordered a King Pride Bucket!");
  const orders = [
    "Rahul from Bandra just ordered a King Pride Bucket!",
    "Priya from Andheri grabbed the Flash Deal!",
    "Sam from Colaba roar-ordered 20pc Wings!",
    "Deepak from Delhi just unlocked a 20% Discount!"
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % orders.length;
      setOrder(orders[i]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="order-ticker">
      <div className="ticker-dot"></div>
      <p>{order}</p>
      <style jsx>{`
        .order-ticker { display: flex; align-items: center; gap: 10px; color: rgba(255,255,255,0.6); font-size: 0.85rem; font-weight: 600; margin-top: 20px; }
        .ticker-dot { width: 8px; height: 8px; background: #4CAF50; border-radius: 50%; box-shadow: 0 0 10px #4CAF50; animation: pulse 1.5s infinite; }
        @keyframes pulse { 0% { opacity: 0.4; } 50% { opacity: 1; } 100% { opacity: 0.4; } }
      `}</style>
    </div>
  );
};

const Hero = () => {
  const chickenRef = useRef(null);
  const glowRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    // Floating chicken
    gsap.to(chickenRef.current, {
      y: -20,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });

    // Pulsing CTA
    gsap.to(ctaRef.current, {
      scale: 1.05,
      boxShadow: "0 0 30px rgba(255,193,7,0.6)",
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });

    // Moving spice particles
    const particles = document.querySelectorAll('.spice');
    particles.forEach(p => {
      gsap.to(p, {
        x: 'random(-50, 50)',
        y: 'random(-50, 50)',
        rotation: 'random(0, 360)',
        duration: 'random(3, 6)',
        repeat: -1,
        yoyo: true,
        ease: "none"
      });
    });
  }, []);

  return (
    <section className="cinematic-hero">
      {/* Background Particles */}
      {[...Array(15)].map((_, i) => (
        <div key={i} className="spice" style={{ 
          top: `${Math.random() * 100}%`, 
          left: `${Math.random() * 100}%`,
          opacity: Math.random() * 0.5
        }}></div>
      ))}

      <div className="container hero-layout flex align-center">
        {/* LEFT SIDE */}
        <div className="hero-left">
          <h1 className="main-headline">INDIA'S <span className="highlight">CRISPIEST</span> DESI FRIED CHICKEN</h1>
          <p className="sub-headline">Secret 11-Spice Masala Blend | Fresh Every Hour</p>
          
          <div className="flash-banner flex align-center justify-between">
            <div className="flash-text flex align-center gap-10">
              <Zap size={20} fill="#000" />
              <span>FLASH DEAL: 8PC BUCKET @ ₹399 <span className="save">(Save ₹200)</span></span>
            </div>
            <CountdownTimer />
          </div>

          <div className="cta-area mt-40">
             <button className="btn-mega-yellow" ref={ctaRef}>
                ORDER NOW - GET 20% OFF
             </button>
             <div className="trust-badges flex gap-25 mt-20">
                <span className="badge-item"><CheckCircle size={14} color="#FFC107" /> Free Delivery</span>
                <span className="badge-item"><CheckCircle size={14} color="#FFC107" /> Ready in 15 Min</span>
                <span className="badge-item"><Trophy size={14} color="#FFC107" /> 1,247 orders today</span>
             </div>
          </div>

          <div className="hero-footer-v8">
             <div className="rating-row flex align-center gap-10 mt-30">
                <div className="stars flex gap-2">
                   {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="#FFC107" color="#FFC107" />)}
                </div>
                <span className="review-count">4.9/5 (2,840+ Reviews)</span>
             </div>
             <OrderTicker />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="hero-right">
          <div className="bucket-platform">
             <div className="steam-wrapper">
                <div className="steam s1"></div>
                <div className="steam s2"></div>
                <div className="steam s3"></div>
             </div>
             <img src={heroImg} alt="Golden Crispy Chicken Bucket" className="mega-bucket" ref={chickenRef} />
             <div className="rim-glow" ref={glowRef}></div>
             <div className="guarantee-badge">
                <div className="g-inner">
                   <span>FRIED FRESH OR <b>FREE</b></span>
                </div>
             </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .cinematic-hero {
          background: #000;
          min-height: calc(100vh - 160px);
          position: relative;
          overflow: hidden;
          color: #fff;
          display: flex;
          align-items: center;
          padding: 60px 0;
        }

        .hero-layout { gap: 60px; z-index: 5; position: relative; }
        .hero-left { flex: 1.2; }
        .hero-right { flex: 1; display: flex; justify-content: center; position: relative; }

        .spice { position: absolute; width: 6px; height: 6px; background: #FFC107; border-radius: 50%; filter: blur(1px); pointer-events: none; }

        .main-headline { font-size: 72px; font-weight: 900; line-height: 1; margin: 0; font-family: var(--font-heading); letter-spacing: -2px; }
        .highlight { color: var(--primary); }
        .sub-headline { font-size: 24px; color: #aaa; margin: 20px 0 35px; font-weight: 500; font-family: var(--font-body); }

        .flash-banner { background: var(--primary); color: #000; padding: 12px 25px; border-radius: 12px; font-weight: 900; width: fit-content; box-shadow: 0 0 30px rgba(255,193,7,0.3); }
        .flash-text { font-size: 1rem; text-transform: uppercase; letter-spacing: 0.5px; }
        .save { opacity: 0.7; font-weight: 700; }

        .btn-mega-yellow { width: 380px; height: 75px; background: var(--primary); color: #000; border: none; border-radius: 12px; font-size: 1.1rem; font-weight: 900; cursor: pointer; text-transform: uppercase; letter-spacing: 1px; transition: 0.3s; }
        
        .badge-item { display: flex; align-items: center; gap: 8px; font-size: 0.9rem; font-weight: 700; color: #ddd; }
        .review-count { font-size: 0.95rem; font-weight: 700; color: #888; }
        
        /* Right Side Styling */
        .bucket-platform { position: relative; width: 100%; display: flex; justify-content: center; align-items: center; }
        .mega-bucket { width: 110%; height: auto; position: relative; z-index: 10; filter: drop-shadow(0 30px 60px rgba(0,0,0,0.8)); }
        
        .rim-glow { position: absolute; width: 600px; height: 600px; background: radial-gradient(circle, rgba(255,193,7,0.2) 0%, transparent 70%); z-index: 1; filter: blur(40px); }
        
        .guarantee-badge { position: absolute; bottom: 20px; right: -20px; z-index: 20; transform: rotate(15deg); }
        .g-inner { background: #fff; color: #000; width: 100px; height: 100px; border-radius: 50%; display: flex; align-items: center; justify-content: center; text-align: center; padding: 10px; font-size: 0.7rem; font-weight: 900; border: 4px dashed var(--primary); }

        /* Steam Effect */
        .steam-wrapper { position: absolute; top: 0; display: flex; gap: 20px; z-index: 11; opacity: 0.4; }
        .steam { width: 20px; height: 100px; background: rgba(255,255,255,0.4); filter: blur(15px); border-radius: 50%; animation: rise 4s infinite; }
        .s2 { animation-delay: 1s; } .s3 { animation-delay: 2s; }
        @keyframes rise { 0% { opacity: 0; transform: translateY(0) scaleX(1); } 50% { opacity: 1; } 100% { opacity: 0; transform: translateY(-100px) scaleX(2); } }

        @media (max-width: 1100px) {
          .main-headline { font-size: 48px; }
          .hero-layout { flex-direction: column; text-align: center; }
          .flash-banner { margin: 0 auto; }
          .trust-badges, .rating-row, .order-ticker { justify-content: center; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
