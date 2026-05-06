import { useState } from 'react';
import './CheckoutPage.css';

const cartItems = [
  { id: 1, brand: 'Aura Collection', name: 'Structured Wool Blazer', variant: 'Dove Gray / M', price: 520, qty: 1, img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&q=80' },
  { id: 2, brand: 'Vanguard', name: 'AeroWeave Runner', variant: 'Phantom White / Size 10', price: 310, qty: 1, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80' },
];

const addons = [
  { id: 'a1', name: 'Compression Socks', price: 28, desc: 'Pairs perfectly with your AeroWeave Runner' },
  { id: 'a2', name: 'Aero Strap', price: 45, desc: 'Upgrade your look with this matching accessory' },
];

const shippingMethods = [
  { id: 'std', label: 'Standard', detail: '5-7 business days', price: 0 },
  { id: 'exp', label: 'Express', detail: '2-3 business days', price: 12 },
  { id: 'over', label: 'Overnight', detail: 'Next business day', price: 28 },
];

const PAYMENT_METHODS = [
  { id: 'card',    label: 'Credit / Debit Card', icon: '💳' },
  { id: 'paypal',  label: 'PayPal',              icon: '🅿' },
  { id: 'apple',   label: 'Apple Pay',            icon: '🍎' },
  { id: 'google',  label: 'Google Pay',           icon: '🔵' },
  { id: 'bnpl',    label: 'Buy Now, Pay Later',   icon: '📅' },
];

const BNPL_PLANS = [
  { id: 'k4', provider: 'Klarna', detail: '4 interest-free payments', amount: null },
  { id: 'a4', provider: 'Afterpay', detail: '4 payments every 2 weeks', amount: null },
  { id: 'a12', provider: 'Affirm', detail: '12 monthly installments', amount: null },
];

const CheckoutPage = ({ navigate }) => {
  const [step, setStep] = useState(1);
  const [shipping, setShipping] = useState('std');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [placed, setPlaced] = useState(false);
  const [payMethod, setPayMethod] = useState('card');
  const [bnplPlan, setBnplPlan] = useState('k4');

  const [form, setForm] = useState({
    email: '', firstName: '', lastName: '', address: '', city: '', zip: '',
    card: '', expiry: '', cvv: '', name: '',
    paypalEmail: '', bnplPhone: '',
  });

  const toggleAddon = (id) => setSelectedAddons(prev =>
    prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
  );

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const addonTotal = addons.filter(a => selectedAddons.includes(a.id)).reduce((s, a) => s + a.price, 0);
  const shipCost = shippingMethods.find(m => m.id === shipping)?.price ?? 0;
  const total = subtotal + addonTotal + shipCost;

  if (placed) {
    return (
      <div className="checkout page-enter" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="order-success glass">
          <div className="order-success__icon">✦</div>
          <h2>Order Placed!</h2>
          <p>Your curated look is on its way. We'll send tracking details to your email shortly.</p>
          <button className="btn btn-primary" onClick={() => navigate('home')}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout page-enter">
      <div className="container checkout__layout">
        {/* Left: Form */}
        <div className="checkout__form-col">
          {/* Logo */}
          <button className="checkout__logo" onClick={() => navigate('home')}>
            <span style={{ color: 'var(--primary)' }}>✦</span> AURA AI
          </button>

          {/* Progress */}
          <div className="checkout__steps">
            {['Contact', 'Shipping', 'Payment'].map((s, i) => (
              <div
                key={s}
                className={`checkout__step ${step > i + 1 ? 'checkout__step--done' : ''} ${step === i + 1 ? 'checkout__step--active' : ''}`}
                onClick={() => step > i + 1 && setStep(i + 1)}
              >
                <div className="checkout__step-num">
                  {step > i + 1 ? '✓' : i + 1}
                </div>
                <span>{s}</span>
              </div>
            ))}
          </div>

          {/* Step 1: Contact */}
          {step === 1 && (
            <div className="checkout__section">
              <h2 className="checkout__section-title">Contact</h2>
              <div className="input-group">
                <label className="input-label">Email</label>
                <input className="input" type="email" placeholder="you@example.com"
                  value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label className="input-label">First Name</label>
                  <input className="input" placeholder="Alex"
                    value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} />
                </div>
                <div className="input-group">
                  <label className="input-label">Last Name</label>
                  <input className="input" placeholder="Chen"
                    value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} />
                </div>
              </div>
              <button className="btn btn-primary checkout__next-btn" onClick={() => setStep(2)}>
                Continue to Shipping →
              </button>
            </div>
          )}

          {/* Step 2: Shipping */}
          {step === 2 && (
            <div className="checkout__section">
              <h2 className="checkout__section-title">Shipping Address</h2>
              <div className="input-group">
                <label className="input-label">Address</label>
                <input className="input" placeholder="123 Style Avenue"
                  value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} />
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label className="input-label">City</label>
                  <input className="input" placeholder="New York"
                    value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} />
                </div>
                <div className="input-group">
                  <label className="input-label">ZIP</label>
                  <input className="input" placeholder="10001"
                    value={form.zip} onChange={e => setForm(f => ({ ...f, zip: e.target.value }))} />
                </div>
              </div>

              <h2 className="checkout__section-title" style={{ marginTop: 8 }}>Shipping Method</h2>
              <div className="shipping-methods">
                {shippingMethods.map(m => (
                  <label key={m.id} className={`shipping-method ${shipping === m.id ? 'shipping-method--active' : ''}`}>
                    <input type="radio" name="shipping" value={m.id} checked={shipping === m.id} onChange={() => setShipping(m.id)} />
                    <div className="shipping-method__info">
                      <span className="shipping-method__label">{m.label}</span>
                      <span className="shipping-method__detail">{m.detail}</span>
                    </div>
                    <span className="shipping-method__price">{m.price === 0 ? 'Free' : `$${m.price}`}</span>
                  </label>
                ))}
              </div>

              <div className="checkout__nav">
                <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn-primary" onClick={() => setStep(3)}>Continue to Payment →</button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="checkout__section">
              <h2 className="checkout__section-title">Payment</h2>

              {/* Method selector */}
              <div className="pay-methods">
                {PAYMENT_METHODS.map(m => (
                  <button
                    key={m.id}
                    className={`pay-method-btn ${payMethod === m.id ? 'pay-method-btn--active' : ''}`}
                    onClick={() => setPayMethod(m.id)}
                  >
                    <span className="pay-method-btn__icon">{m.icon}</span>
                    <span className="pay-method-btn__label">{m.label}</span>
                  </button>
                ))}
              </div>

              {/* Card fields */}
              {payMethod === 'card' && (
                <div className="pay-fields">
                  <div className="pay-card-logos">
                    {['VISA', 'MC', 'AMEX', 'DISC'].map(b => (
                      <span key={b} className="card-brand-badge">{b}</span>
                    ))}
                  </div>
                  <div className="input-group">
                    <label className="input-label">Card Number</label>
                    <input className="input" placeholder="1234  5678  9012  3456"
                      value={form.card} onChange={e => setForm(f => ({ ...f, card: e.target.value }))} />
                  </div>
                  <div className="form-row">
                    <div className="input-group">
                      <label className="input-label">Expiry</label>
                      <input className="input" placeholder="MM / YY"
                        value={form.expiry} onChange={e => setForm(f => ({ ...f, expiry: e.target.value }))} />
                    </div>
                    <div className="input-group">
                      <label className="input-label">CVV</label>
                      <input className="input" placeholder="···"
                        value={form.cvv} onChange={e => setForm(f => ({ ...f, cvv: e.target.value }))} />
                    </div>
                  </div>
                  <div className="input-group">
                    <label className="input-label">Name on Card</label>
                    <input className="input" placeholder="Alex Chen"
                      value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                  </div>
                </div>
              )}

              {/* PayPal */}
              {payMethod === 'paypal' && (
                <div className="pay-fields pay-redirect-panel">
                  <div className="pay-redirect-logo paypal-logo">Pay<span>Pal</span></div>
                  <p className="pay-redirect-desc">You'll be securely redirected to PayPal to complete your payment.</p>
                  <div className="input-group">
                    <label className="input-label">PayPal Email (optional prefill)</label>
                    <input className="input" type="email" placeholder="you@paypal.com"
                      value={form.paypalEmail} onChange={e => setForm(f => ({ ...f, paypalEmail: e.target.value }))} />
                  </div>
                </div>
              )}

              {/* Apple Pay */}
              {payMethod === 'apple' && (
                <div className="pay-fields pay-redirect-panel">
                  <div className="pay-redirect-logo apple-logo">🍎 Apple Pay</div>
                  <p className="pay-redirect-desc">Complete your purchase with Face ID, Touch ID, or your Apple Watch. Fast, secure, private.</p>
                  <button className="apple-pay-btn" onClick={() => setPlaced(true)}>
                    <span>🍎</span> Pay with Apple Pay
                  </button>
                </div>
              )}

              {/* Google Pay */}
              {payMethod === 'google' && (
                <div className="pay-fields pay-redirect-panel">
                  <div className="pay-redirect-logo google-logo">
                    <span style={{color:'#4285F4'}}>G</span>
                    <span style={{color:'#EA4335'}}>o</span>
                    <span style={{color:'#FBBC05'}}>o</span>
                    <span style={{color:'#4285F4'}}>g</span>
                    <span style={{color:'#34A853'}}>l</span>
                    <span style={{color:'#EA4335'}}>e</span>
                    &nbsp;Pay
                  </div>
                  <p className="pay-redirect-desc">Pay instantly with your saved Google account. No card details needed.</p>
                  <button className="google-pay-btn" onClick={() => setPlaced(true)}>
                    <span>🔵</span> Pay with Google Pay
                  </button>
                </div>
              )}

              {/* BNPL */}
              {payMethod === 'bnpl' && (
                <div className="pay-fields">
                  <p className="bnpl-intro">Split your ${total} into manageable payments — 0% interest on select plans.</p>
                  <div className="bnpl-plans">
                    {BNPL_PLANS.map(plan => {
                      const installment = plan.id === 'a12'
                        ? (total / 12).toFixed(2)
                        : (total / 4).toFixed(2);
                      return (
                        <label key={plan.id} className={`bnpl-plan ${bnplPlan === plan.id ? 'bnpl-plan--active' : ''}`}>
                          <input type="radio" name="bnpl" checked={bnplPlan === plan.id} onChange={() => setBnplPlan(plan.id)} />
                          <div className="bnpl-plan__info">
                            <span className="bnpl-plan__provider">{plan.provider}</span>
                            <span className="bnpl-plan__detail">{plan.detail}</span>
                          </div>
                          <span className="bnpl-plan__amount">${installment}<span>/mo</span></span>
                        </label>
                      );
                    })}
                  </div>
                  <div className="input-group" style={{marginTop: 8}}>
                    <label className="input-label">Mobile Number (for verification)</label>
                    <input className="input" placeholder="+1 (555) 000-0000"
                      value={form.bnplPhone} onChange={e => setForm(f => ({ ...f, bnplPhone: e.target.value }))} />
                  </div>
                </div>
              )}

              {/* AI Add-ons */}
              <div className="addons-section">
                <div className="ai-chip" style={{ marginBottom: 12 }}><span className="sparkle">✦</span> Intelligent Add-ons</div>
                <div className="addons-list">
                  {addons.map(a => (
                    <label key={a.id} className={`addon-item ${selectedAddons.includes(a.id) ? 'addon-item--active' : ''}`}>
                      <input type="checkbox" checked={selectedAddons.includes(a.id)} onChange={() => toggleAddon(a.id)} />
                      <div className="addon-item__info">
                        <span className="addon-item__name">{a.name}</span>
                        <span className="addon-item__desc">{a.desc}</span>
                      </div>
                      <span className="addon-item__price">+${a.price}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Nav */}
              {payMethod !== 'apple' && payMethod !== 'google' && (
                <div className="checkout__nav">
                  <button className="btn btn-ghost" onClick={() => setStep(2)}>← Back</button>
                  <button className="btn btn-primary checkout__place-btn" onClick={() => setPlaced(true)}>
                    {payMethod === 'paypal' ? 'Continue to PayPal →' : `Place Order · $${total}`}
                  </button>
                </div>
              )}
              {(payMethod === 'apple' || payMethod === 'google') && (
                <button className="btn btn-ghost" style={{marginTop:16}} onClick={() => setStep(2)}>← Back</button>
              )}

              <p className="checkout__secure">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                Secured by 256-bit SSL encryption
              </p>
            </div>
          )}
        </div>

        {/* Right: Order summary */}
        <div className="checkout__summary">
          <h3 className="checkout__summary-title">Order Summary</h3>

          <div className="checkout__items">
            {cartItems.map(item => (
              <div key={item.id} className="checkout__item">
                <div className="checkout__item-img">
                  <img src={item.img} alt={item.name} />
                  <span className="checkout__item-qty">{item.qty}</span>
                </div>
                <div className="checkout__item-info">
                  <span className="checkout__item-brand">{item.brand}</span>
                  <span className="checkout__item-name">{item.name}</span>
                  <span className="checkout__item-variant">{item.variant}</span>
                </div>
                <span className="checkout__item-price">${item.price}</span>
              </div>
            ))}
          </div>

          <div className="checkout__totals">
            <div className="checkout__total-row">
              <span>Subtotal</span><span>${subtotal}</span>
            </div>
            {addonTotal > 0 && (
              <div className="checkout__total-row">
                <span>Add-ons</span><span>+${addonTotal}</span>
              </div>
            )}
            <div className="checkout__total-row">
              <span>Shipping</span><span>{shipCost === 0 ? 'Free' : `$${shipCost}`}</span>
            </div>
            <div className="checkout__total-row checkout__total-row--grand">
              <span>Total</span><span>${total}</span>
            </div>
          </div>

          <div className="glass checkout__ai-note">
            <div className="ai-chip"><span className="sparkle">✦</span> AI Insight</div>
            <p>You're saving $160 on this curated look. Your style match score for this order is 97%.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
