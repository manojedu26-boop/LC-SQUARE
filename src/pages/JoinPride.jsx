import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import lionLogo from '../assets/images/lion_logo.png';

const JoinPride = () => {
  return (
    <div className="join-pride-page">
      <div className="auth-card">
        <div className="auth-header text-center">
          <img src={lionLogo} alt="Lion Logo" className="auth-logo" />
          <h1 className="brand-font">JOIN THE PRIDE</h1>
          <p>Unlock legendary rewards, early access to deals, and free delivery on your first feast.</p>
        </div>

        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label><Mail size={16} /> Email Address</label>
            <input type="email" placeholder="king@jungle.com" />
          </div>
          <div className="form-group">
            <label><Lock size={16} /> Password</label>
            <input type="password" placeholder="••••••••" />
          </div>
          <button className="btn-auth-submit mt-20">ENTER THE JUNGLE <ArrowRight size={18} /></button>
        </form>

        <div className="auth-footer text-center mt-30">
          <p>Already a member of the pride? <a href="#">Roar in here</a></p>
        </div>
      </div>

      <style jsx>{`
        .join-pride-page {
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fafafa;
          padding: 40px 20px;
        }

        .auth-card {
          background: #fff;
          padding: 60px;
          border-radius: 24px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.05);
          width: 100%;
          max-width: 500px;
          border: 2px solid var(--secondary);
        }

        .auth-logo { height: 80px; margin-bottom: 20px; }
        h1 { font-size: 3rem; color: var(--secondary); margin-bottom: 15px; }
        p { color: #666; font-size: 1rem; line-height: 1.5; }

        .auth-form { display: flex; flex-direction: column; gap: 20px; margin-top: 40px; }
        .form-group { display: flex; flex-direction: column; gap: 10px; text-align: left; }
        .form-group label { font-weight: 800; text-transform: uppercase; font-size: 0.8rem; display: flex; align-items: center; gap: 10px; color: var(--secondary); }
        .form-group input { padding: 15px; border-radius: 10px; border: 1px solid #eee; background: #f9f9f9; font-family: var(--font-body); font-size: 1rem; }
        .form-group input:focus { outline: 2px solid var(--primary); border-color: transparent; }

        .btn-auth-submit { background: var(--secondary); color: var(--primary); border: none; padding: 18px; border-radius: 50px; font-weight: 900; text-transform: uppercase; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 12px; transition: 0.3s ease; }
        .btn-auth-submit:hover { background: var(--primary); color: var(--secondary); transform: scale(1.02); }

        .mt-20 { margin-top: 20px; }
        .mt-30 { margin-top: 30px; }
        .text-center { text-align: center; }
        
        .auth-footer a { color: var(--primary-dark); font-weight: 800; text-decoration: none; }
      `}</style>
    </div>
  );
};

export default JoinPride;
