import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, CreditCard, Smartphone, CheckCircle, Trash2 } from 'lucide-react';

const CartPage = ({ cart, setCart }) => {
  const [step, setStep] = useState('summary'); // summary, payment, success
  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const total = subtotal + 35; // delivery fee, removed GST

  const handleCheckout = () => setStep('payment');
  const handlePayment = () => setStep('success');

  const removeItem = (idx) => {
    const newCart = [...cart];
    newCart.splice(idx, 1);
    setCart(newCart);
  };

  if (cart.length === 0 && step !== 'success') {
    return (
      <div className="cart-empty container flex flex-column align-center justify-center">
        <ShoppingBag size={80} className="mb-20" color="#ddd" />
        <h2 className="brand-font">YOUR PRIDE IS EMPTY</h2>
        <p>No legends to feast on yet. Add some crispy goodness!</p>
        <Link to="/" className="btn-primary-v2 mt-20">Browse Menu</Link>
        <style jsx>{`
          .cart-empty { min-height: 70vh; text-align: center; }
          .btn-primary-v2 { background: var(--secondary); color: #fff; padding: 12px 30px; border-radius: 50px; font-weight: 800; text-decoration: none; display: inline-block; }
        `}</style>
      </div>
    );
  }

  return (
    <div className="cart-page-wrapper">
      <div className="container py-60">
        
        {step === 'summary' && (
          <div className="cart-grid">
            <div className="cart-items-side">
              <h1 className="brand-font mb-30">Your Selection ({cart.length})</h1>
              <div className="items-stack">
                {cart.map((item, idx) => (
                  <div key={idx} className="cart-item-row flex align-center justify-between">
                    <Link to={item.category ? `/menu/${item.category}` : '/deals'} className="flex align-center gap-25 item-link-v9">
                      <div className="item-thumb-box">
                        <img src={item.img || item.image} alt={item.name} className="mini-thumb" />
                      </div>
                      <div className="item-info">
                        <h3>{item.name}</h3>
                        <p className="item-desc-v4">{item.desc || "A legendary LC² delight."}</p>
                        <div className="item-meta-v4">
                           <span className="price-v4">₹{item.price}</span>
                           <span className="roar-guarantee">GOLDEN CRUNCH</span>
                        </div>
                      </div>
                    </Link>
                    <button className="remove-btn" onClick={() => removeItem(idx)}>
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="summary-side">
              <div className="summary-card">
                <h2>ORDER SUMMARY</h2>
                <div className="summary-row flex justify-between"><span>Subtotal</span><span>₹{subtotal}</span></div>
                <div className="summary-row flex justify-between"><span>Delivery Fee</span><span>₹35</span></div>
                <div className="total-row flex justify-between mt-20 pt-20">
                  <span>TOTAL SAVINGS</span>
                  <span>₹{total}</span>
                </div>
                <button className="btn-checkout-v4 mt-30" onClick={handleCheckout}>Proceed to Checkout</button>
              </div>
            </div>
          </div>
        )}

        {step === 'payment' && (
          <div className="payment-modal container-mini">
             <h1 className="brand-font text-center mb-30">SELECT PAYMENT</h1>
             <div className="pay-methods flex flex-column gap-20">
                <div className="pay-card flex align-center gap-20" onClick={handlePayment}>
                   <Smartphone size={32} color="#FFC107" />
                   <div><h3>UPI (GPay/PhonePe)</h3><p>Fast & Secure</p></div>
                </div>
                <div className="pay-card flex align-center gap-20" onClick={handlePayment}>
                   <CreditCard size={32} color="#FFC107" />
                   <div><h3>Credit / Debit Card</h3><p>All cards accepted</p></div>
                </div>
             </div>
             <button className="back-link-v4 mt-30" onClick={() => setStep('summary')}><ArrowLeft size={16} /> Back to order</button>
          </div>
        )}

        {step === 'success' && (
          <div className="success-screen text-center flex flex-column align-center">
             <div className="check-circle-v4 mb-30"><CheckCircle size={60} /></div>
             <h1 className="brand-font">ORDER ROARING!</h1>
             <p className="mt-10">Your feast is being prepared by the pride.</p>
             <Link to="/" className="btn-primary-v2 mt-40" onClick={() => setCart([])}>Roar Again</Link>
          </div>
        )}

      </div>

      <style jsx>{`
        .cart-page-wrapper { background: #fafafa; min-height: 100vh; }
        .cart-grid { display: grid; grid-template-columns: 1.6fr 1fr; gap: 50px; }
        .cart-item-row { background: #fff; padding: 25px; border-radius: 24px; border: 1px solid #eee; transition: 0.3s; }
        .item-link-v9 { text-decoration: none; color: inherit; flex: 1; }
        .item-thumb-box { width: 100px; height: 100px; border-radius: 12px; overflow: hidden; }
        .mini-thumb { width: 100%; height: 100%; object-fit: cover; }
        
        .item-info h3 { font-size: 1.4rem; font-weight: 900; margin: 0; }
        .item-desc-v4 { font-size: 0.85rem; color: #777; margin: 8px 0; max-width: 400px; }
        .price-v4 { font-weight: 900; color: #000; font-size: 1.3rem; }
        .roar-guarantee { font-size: 0.65rem; background: #fff4e5; color: #ff9800; font-weight: 900; padding: 4px 10px; border-radius: 4px; }
        
        .remove-btn { background: #fff1f1; border: none; color: #ff5252; width: 45px; height: 45px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.3s; }
        .remove-btn:hover { background: #ff5252; color: #fff; transform: scale(1.1); }

        .summary-card { background: #fff; padding: 40px; border-radius: 30px; border: 1px solid #eee; box-shadow: 0 20px 50px rgba(0,0,0,0.05); }
        .total-row { font-size: 2rem; font-weight: 900; color: var(--secondary); border-top: 2px solid #f0f0f0; padding-top: 20px; }
        .btn-checkout-v4 { background: var(--primary); color: #000; width: 100%; border: none; padding: 20px; border-radius: 15px; font-weight: 900; text-transform: uppercase; cursor: pointer; }

        .pay-card { background: #fff; border: 2px solid #eee; padding: 25px; border-radius: 20px; cursor: pointer; transition: 0.3s; }
        .pay-card:hover { border-color: var(--primary); transform: translateX(10px); }
      `}</style>
    </div>
  );
};

export default CartPage;
