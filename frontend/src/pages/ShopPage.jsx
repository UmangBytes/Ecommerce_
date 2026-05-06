import { useState } from 'react';
import './ShopPage.css';

const allProducts = [
  { id: 1, brand: 'Aura Collection', name: 'Bias-Cut Silk Slip', price: 295, category: 'Clothing', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80', aiPick: true },
  { id: 2, brand: 'Studio Atelier', name: 'Geometric Crossbody', price: 450, category: 'Bags', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80', aiPick: false },
  { id: 3, brand: 'Vanguard', name: 'Sculptural Pump', price: 380, category: 'Shoes', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80', aiPick: true },
  { id: 4, brand: 'Aura Essentials', name: 'Weekend Carryall', price: 210, category: 'Bags', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80', aiPick: false },
  { id: 5, brand: 'Optic', name: 'Angular Frame', price: 185, category: 'Accessories', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80', aiPick: false },
  { id: 6, brand: 'Lumina', name: 'Molten Hoops', price: 120, category: 'Jewelry', img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80', aiPick: true },
  { id: 7, brand: 'Aura Collection', name: 'Structured Wool Blazer', price: 520, category: 'Clothing', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', aiPick: false },
  { id: 8, brand: 'Vanguard', name: 'Ankle Boot', price: 310, category: 'Shoes', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', aiPick: true },
];

const cats = ['All', 'Clothing', 'Bags', 'Shoes', 'Jewelry', 'Accessories'];
const sortOpts = ['Recommended', 'Price: Low to High', 'Price: High to Low', 'Newest'];

const ShopPage = ({ navigate }) => {
  const [activeCat, setActiveCat] = useState('All');
  const [aiOnly, setAiOnly] = useState(false);
  const [sort, setSort] = useState('Recommended');
  const [priceMax, setPriceMax] = useState(600);

  let list = allProducts.filter(p => {
    if (activeCat !== 'All' && p.category !== activeCat) return false;
    if (aiOnly && !p.aiPick) return false;
    if (p.price > priceMax) return false;
    return true;
  });

  if (sort === 'Price: Low to High') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'Price: High to Low') list = [...list].sort((a, b) => b.price - a.price);

  return (
    <div className="shop page-enter">
      <div className="container shop__layout">
        {/* ── Sidebar ── */}
        <aside className="shop__sidebar">
          <div className="sidebar__section">
            <h3 className="sidebar__title">Smart Filters</h3>

            <button
              className={`ai-filter-btn ${aiOnly ? 'ai-filter-btn--on' : ''}`}
              onClick={() => setAiOnly(v => !v)}
            >
              <span className="sparkle">✦</span>
              AI Curation Only
            </button>
          </div>

          <div className="sidebar__section">
            <span className="sidebar__label">Category</span>
            <div className="sidebar__cats">
              {cats.map(c => (
                <button
                  key={c}
                  className={`sidebar__cat-btn ${activeCat === c ? 'sidebar__cat-btn--active' : ''}`}
                  onClick={() => setActiveCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar__section">
            <span className="sidebar__label">Max Price: <strong>${priceMax}</strong></span>
            <input
              type="range" min={50} max={600} step={10}
              value={priceMax}
              onChange={e => setPriceMax(+e.target.value)}
              className="sidebar__range"
            />
            <div className="sidebar__range-labels">
              <span>$50</span><span>$600</span>
            </div>
          </div>

          <div className="sidebar__section">
            <span className="sidebar__label">Sort By</span>
            <div className="sidebar__cats">
              {sortOpts.map(s => (
                <button
                  key={s}
                  className={`sidebar__cat-btn ${sort === s ? 'sidebar__cat-btn--active' : ''}`}
                  onClick={() => setSort(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* ── Grid ── */}
        <div className="shop__main">
          <div className="shop__header">
            <span className="shop__count">Showing <strong>{list.length}</strong> curated results</span>
          </div>

          {list.length === 0 ? (
            <div className="shop__empty">
              <span style={{ fontSize: 40 }}>✦</span>
              <p>No items match your filters.</p>
              <button className="btn btn-ghost" onClick={() => { setActiveCat('All'); setAiOnly(false); setPriceMax(600); }}>Reset Filters</button>
            </div>
          ) : (
            <div className="shop__grid">
              {list.map(p => (
                <div key={p.id} className="card shop-card" onClick={() => navigate('product')}>
                  <div className="shop-card__img-wrap">
                    <img src={p.img} alt={p.name} />
                    {p.aiPick && (
                      <div className="shop-card__ai-badge"><span className="sparkle">✦</span> AI Pick</div>
                    )}
                    <button className="shop-card__fav btn-icon" onClick={e => e.stopPropagation()} aria-label="Favourite">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                    </button>
                  </div>
                  <div className="shop-card__info">
                    <span className="shop-card__brand">{p.brand}</span>
                    <span className="shop-card__name">{p.name}</span>
                    <div className="shop-card__footer">
                      <span className="shop-card__price">${p.price}</span>
                      <button
                        className="btn btn-primary shop-card__buy"
                        onClick={e => { e.stopPropagation(); navigate('checkout'); }}
                      >Add to Bag</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
