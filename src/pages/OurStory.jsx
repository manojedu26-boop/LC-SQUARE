import React, { useState } from 'react';
import { Star, Quote, X } from 'lucide-react';

const ReviewCard = ({ name, role, review, rating, date }) => {
  return (
    <div className="review-card">
      <div className="review-header flex justify-between align-center">
        <div className="user-info flex align-center gap-15">
          <div className="avatar">{name[0]}</div>
          <div>
            <h4>{name}</h4>
            <span className="role">{role}</span>
          </div>
        </div>
        <div className="rating-date text-right">
           <div className="stars flex gap-2">
             {[...Array(rating)].map((_, i) => <Star key={i} size={14} fill="#FFC107" color="#FFC107" />)}
           </div>
           <span className="date">{date}</span>
        </div>
      </div>
      <div className="review-body">
         <Quote size={20} className="q-icon" />
         <p>{review}</p>
      </div>
      <style jsx>{`
        .review-card { background: #fff; padding: 40px; border-radius: 20px; box-shadow: 0 10px 40px rgba(0,0,0,0.05); border: 1px solid #eee; margin-bottom: 30px; position: relative; overflow: hidden; }
        .review-card:before { content: ''; position: absolute; left: 0; top: 0; width: 4px; height: 100%; background: var(--primary); }
        .avatar { width: 50px; height: 50px; background: #f0f0f0; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 900; color: var(--secondary); font-size: 1.2rem; border: 2px solid var(--primary); }
        h4 { font-size: 1.1rem; color: #111; margin: 0; }
        .role { font-size: 0.75rem; color: #888; font-weight: 700; text-transform: uppercase; }
        .date { font-size: 0.7rem; color: #aaa; }
        .review-body { margin-top: 25px; position: relative; }
        .q-icon { color: var(--primary); opacity: 0.2; position: absolute; top: -10px; left: -10px; }
        .review-body p { font-size: 1rem; color: #444; line-height: 1.7; font-style: italic; }
      `}</style>
    </div>
  );
};

const OurStory = () => {
  const [showModal, setShowModal] = useState(false);
  const [reviews, setReviews] = useState([
    { name: "Madan Richards", role: "Local Guide", rating: 5, date: "1 year ago", review: "Service is quick and friendly. The outlet is clean and Their unique sauces and sides complement the chicken, making it a go-to spot for..." },
    { name: "Doral Raj", role: "Local Guide", rating: 5, date: "a year ago", review: "Best fried chicken place in Bangalore, had a hssm experience... feels juicy and fresh.. the owner here is too kind add few pieces extra to your order.. don't miss the complimentary chicken soup.. and the iconic crispy chicken pizza..." },
    { name: "Aishu Sathish", role: "Local Guide", rating: 5, date: "7 months ago", review: "I went here along with a group of friends yesterday. It is an amazing place for quick bites. We had the pizza chicken sandwich which was really great. But the star of the show was barbeque chicken wings." },
    { name: "Prem Chand", role: "Food Critic", rating: 5, date: "3 months ago", review: "Manchow soup is the best one I ever had, shawarma and fried rolls are yummy. The consistency of LC2 is unmatched across India." }
  ]);

  const [newReview, setNewReview] = useState({ name: '', rating: 5, review: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.review) return;
    setReviews([{ ...newReview, role: "Recent Customer", date: "Just now" }, ...reviews]);
    setShowModal(false);
    setNewReview({ name: '', rating: 5, review: '' });
  };

  return (
    <div className="story-page">
      {showModal && (
        <div className="modal-overlay">
           <div className="review-modal">
              <button className="close-btn" onClick={() => setShowModal(false)}><X size={24} /></button>
              <h2 className="brand-font">LEAVE YOUR ROAR</h2>
              <form onSubmit={handleSubmit} className="flex flex-column gap-25">
                 <div className="form-group">
                   <label>YOUR NAME</label>
                   <input 
                      type="text" 
                      placeholder="e.g. Leo King" 
                      value={newReview.name} 
                      onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                      required
                   />
                 </div>
                 
                 <div className="form-group">
                    <label>RATING</label>
                    <div className="star-picker flex gap-10">
                       {[1,2,3,4,5].map(s => (
                          <Star 
                             key={s} 
                             size={32} 
                             fill={s <= newReview.rating ? "#FFC107" : "none"} 
                             color="#FFC107" 
                             onClick={() => setNewReview({...newReview, rating: s})}
                             className="cursor-pointer hover-scale"
                          />
                       ))}
                    </div>
                 </div>

                 <div className="form-group">
                   <label>EXPERIENCE</label>
                   <textarea 
                      placeholder="Tell the pride about your feast..." 
                      rows="4"
                      value={newReview.review}
                      onChange={(e) => setNewReview({...newReview, review: e.target.value})}
                      required
                   ></textarea>
                 </div>

                 <button type="submit" className="submit-review-btn">Submit My Review</button>
              </form>
           </div>
        </div>
      )}

      <div className="story-hero">
        <div className="container py-100 text-center">
          <span className="pre-title">THE LC² LEGEND</span>
          <h1 className="brand-font display-1">FROM RAJAJINAGAR TO ALL OF INDIA</h1>
          <p className="description">Starting from the heart of Rajajinagar, LC² has roared across the landscape of India, bringing the most authentic and crispy desi flavors to every plate. Our commitment to freshness and the secret 11-spice blend is the heartbeat of our success.</p>
        </div>
      </div>

      <div className="reviews-section container py-80">
        <div className="section-head mb-60 text-center">
           <h2 className="brand-font">THE ROAR OF OUR PRIDE</h2>
           <p className="subtitle-sm">Real stories from real chicken lovers on the wild side.</p>
        </div>
        
        <div className="reviews-list">
           {reviews.map((rev, i) => <ReviewCard key={i} {...rev} />)}
        </div>
      </div>

      <div className="story-footer py-80 background-dark">
         <div className="container text-center">
            <h2 className="brand-font display-wide">JOIN THE JOURNEY</h2>
            <p>Every bite tells a part of our story. What's yours?</p>
            <button className="btn-mega mt-40" onClick={() => setShowModal(true)}>WRITE A REVIEW</button>
         </div>
      </div>

      <style jsx>{`
        .story-page { background: #fff; }
        .story-hero { background: #111; color: #fff; border-bottom: 5px solid var(--primary); }
        .pre-title { letter-spacing: 5px; color: var(--primary); font-weight: 800; font-size: 0.9rem; margin-bottom: 15px; display: block; }
        .display-1 { font-size: 5rem; color: #fff; margin-bottom: 30px; line-height: 0.9; max-width: 900px; margin-left: auto; margin-right: auto; }
        .description { font-size: 1.4rem; color: #888; max-width: 800px; margin: 0 auto; line-height: 1.6; }

        .reviews-section { background: #fdfdfd; }
        .reviews-list { max-width: 1000px; margin: 0 auto; }
        .subtitle-sm { opacity: 0.6; font-size: 1.1rem; }
        
        .background-dark { background: #111; color: #fff; border-top: 5px solid var(--primary); }
        .display-wide { font-size: 4rem; color: var(--primary); }
        .btn-mega { background: var(--primary); color: #000; padding: 15px 50px; border-radius: 50px; font-weight: 900; border: none; cursor: pointer; font-size: 1rem; text-transform: uppercase; box-shadow: 0 10px 20px rgba(255,193,7,0.4); }

        .modal-overlay { 
          position: fixed; 
          inset: 0; 
          background: rgba(0,0,0,0.85); 
          z-index: 3000; 
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(5px);
        }
        .review-modal { 
          background: #fff; 
          width: 90%; 
          max-width: 550px; 
          padding: 50px; 
          border-radius: 30px; 
          position: relative; 
          box-shadow: 0 30px 60px rgba(0,0,0,0.3);
          animation: modalPop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        @keyframes modalPop { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        
        .close-btn { position: absolute; top: 25px; right: 25px; background: #f5f5f5; border: none; cursor: pointer; color: #333; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: 0.3s; }
        .close-btn:hover { background: var(--primary); color: #000; }
        
        .review-modal h2 { font-size: 3rem; margin-bottom: 35px; color: var(--secondary); text-align: center; }
        
        .form-group { display: flex; flex-direction: column; gap: 8px; }
        .form-group label { font-size: 0.75rem; font-weight: 900; color: #999; letter-spacing: 1px; }
        
        input, textarea { padding: 18px; border-radius: 12px; border: 2px solid #eee; font-size: 1rem; width: 100%; transition: 0.3s; font-family: inherit; }
        input:focus, textarea:focus { border-color: var(--primary); outline: none; background: #fffcf0; }
        
        .cursor-pointer { cursor: pointer; }
        .hover-scale:hover { transform: scale(1.2); transition: 0.2s; }
        
        .submit-review-btn { 
          background: var(--secondary); 
          color: var(--primary); 
          border: none; 
          padding: 22px; 
          border-radius: 15px; 
          font-weight: 900; 
          cursor: pointer; 
          font-size: 1.1rem; 
          text-transform: uppercase; 
          letter-spacing: 2px;
          transition: 0.3s;
          margin-top: 10px;
        }
        .submit-review-btn:hover { background: #000; transform: translateY(-3px); box-shadow: 0 10px 20px rgba(0,0,0,0.2); }

        @media (max-width: 768px) {
          .display-1 { font-size: 3rem; }
          .review-modal { padding: 30px; }
          .review-modal h2 { font-size: 2rem; }
        }
      `}</style>
    </div>
  );
};

export default OurStory;
