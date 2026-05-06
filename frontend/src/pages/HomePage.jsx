import { useState } from 'react';
import './HomePage.css';

const products = [
  { id: 1, brand: 'Aura Collection', name: 'The Structured Trench', price: 450, category: 'Outerwear', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', tag: 'Trending' },
  { id: 2, brand: 'Studio Atelier', name: 'Minimalist Tote', price: 220, category: 'Bags', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80', tag: 'AI Pick' },
  { id: 3, brand: 'Vanguard', name: 'Sculptural Pump', price: 380, category: 'Shoes', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80', tag: '' },
  { id: 4, brand: 'Lumina', name: 'Molten Hoops', price: 120, category: 'Jewelry', img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80', tag: 'New' },
];

const categories = ['All', 'Outerwear', 'Bags', 'Shoes', 'Jewelry'];

const HomePage = ({ navigate }) => {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? products : products.filter(p => p.category === active);

  return (
    <div className="home page-enter">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__bg-grad" />
        <div className="container hero__content">
          <div className="ai-chip hero__chip">
            <span className="sparkle">✦</span> AI-Powered Curation
          </div>
          <h1 className="hero__title">
            Discover Your<br/>
            <span className="hero__title-accent">Signature Aesthetic</span>
          </h1>
          <p className="hero__sub">
            Our AI analyzes your preferences, current trends, and lifestyle to curate a wardrobe uniquely tailored to you. Quietly intelligent, perfectly styled.
          </p>
          <div className="hero__actions">
            <button className="btn btn-primary hero__cta" onClick={() => navigate('shop')}>
              Start Discovering
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <button className="btn btn-ghost" onClick={() => navigate('stylist')}>
              Meet Your Stylist
            </button>
          </div>

          {/* Floating stats */}
          <div className="hero__stats">
            {[['12K+', 'Curated Pieces'], ['98%', 'Style Match Rate'], ['50ms', 'AI Response']].map(([val, label]) => (
              <div key={label} className="hero__stat glass">
                <span className="hero__stat-val">{val}</span>
                <span className="hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual */}
        <div className="hero__visual">
          <div className="hero__img-wrap">
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=85" alt="Fashion editorial" />
            <div className="hero__img-overlay glass">
              <span className="sparkle" style={{ color: 'var(--primary)' }}>✦</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>AI Insight</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--on-surface-variant)', marginTop: 2 }}>
                  Neutral tones are trending +34% this season
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trending ── */}
      <section className="section trending">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="ai-chip" style={{ marginBottom: 16 }}><span className="sparkle">✦</span> Trending for You</div>
              <h2>Curated Picks</h2>
              <p className="section-sub">Based on your recent style interactions.</p>
            </div>
            <div className="category-filters">
              {categories.map(c => (
                <button
                  key={c}
                  className={`tag ${active === c ? 'active' : ''}`}
                  onClick={() => setActive(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {filtered.map(p => (
              <div key={p.id} className="card product-card" onClick={() => navigate('product')}>
                <div className="product-card__img-wrap">
                  <img src={p.img} alt={p.name} className="product-card__img" />
                  {p.tag && <span className="product-card__tag">{p.tag}</span>}
                  <button className="product-card__fav btn-icon" onClick={e => e.stopPropagation()} aria-label="Favourite">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                  </button>
                </div>
                <div className="product-card__info">
                  <span className="product-card__brand">{p.brand}</span>
                  <span className="product-card__name">{p.name}</span>
                  <div className="product-card__footer">
                    <span className="product-card__price">${p.price}</span>
                    <button className="btn btn-primary product-card__buy" onClick={e => { e.stopPropagation(); navigate('checkout'); }}>
                      Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <button className="btn btn-ghost" onClick={() => navigate('shop')}>View All Collections →</button>
          </div>
        </div>
      </section>

      {/* ── AI Banner ── */}
      <section className="section-sm ai-banner-section">
        <div className="container">
          <div className="ai-banner glass">
            <div className="ai-banner__text">
              <div className="ai-chip"><span className="sparkle">✦</span> AI Insight</div>
              <p className="ai-banner__quote">
                Based on your interest in neutral tones, incorporating subtle textures can elevate your everyday look.
              </p>
            </div>
            <button className="btn btn-primary" onClick={() => navigate('stylist')}>Chat with Stylist →</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
