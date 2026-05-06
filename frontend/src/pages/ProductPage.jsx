import { useState } from 'react';
import './ProductPage.css';

const images = [
  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=85',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=85',
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=85',
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=85',
];

const sizes = ['XS', 'S', 'M', 'L', 'XL'];
const colors = [
  { name: 'Dove Gray', hex: '#b0aaa8' },
  { name: 'Ivory', hex: '#f5f0e8' },
  { name: 'Midnight', hex: '#1c1c2e' },
];

const related = [
  { id: 2, brand: 'Studio Atelier', name: 'Geometric Crossbody', price: 450, img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80' },
  { id: 3, brand: 'Vanguard', name: 'Sculptural Pump', price: 380, img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80' },
  { id: 4, brand: 'Lumina', name: 'Molten Hoops', price: 120, img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80' },
];

const ProductPage = ({ navigate }) => {
  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-page page-enter">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <button onClick={() => navigate('home')}>Home</button>
          <span>/</span>
          <button onClick={() => navigate('shop')}>Shop</button>
          <span>/</span>
          <span>Structured Wool Blazer</span>
        </nav>

        {/* Main layout */}
        <div className="product-page__layout">
          {/* Gallery */}
          <div className="product-gallery">
            <div className="product-gallery__thumbs">
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`gallery-thumb ${activeImg === i ? 'gallery-thumb--active' : ''}`}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={img} alt={`View ${i + 1}`} />
                </button>
              ))}
            </div>
            <div className="product-gallery__main">
              <img src={images[activeImg]} alt="Structured Wool Blazer" />
              <div className="product-gallery__badge">
                <div className="ai-chip"><span className="sparkle">✦</span> Style Match: 97%</div>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="product-info">
            <div className="product-info__top">
              <span className="product-info__brand">Aura Collection</span>
              <div className="ai-chip"><span className="sparkle">✦</span> AI Pick</div>
            </div>

            <h1 className="product-info__name">Structured Wool Blazer</h1>

            <div className="product-info__rating">
              <span className="stars">★★★★★</span>
              <span className="product-info__reviews">4.9 (128 reviews)</span>
            </div>

            <div className="product-info__price">
              <span className="product-info__price-main">$520</span>
              <span className="product-info__price-orig">$680</span>
              <span className="product-info__discount">24% OFF</span>
            </div>

            <p className="product-info__desc">
              Crafted from a premium Italian wool blend, this blazer embodies quiet luxury. The structured silhouette with a relaxed, modern fit makes it a cornerstone of your curated wardrobe.
            </p>

            {/* Color */}
            <div className="product-option">
              <span className="product-option__label">Color — <strong>{colors[selectedColor].name}</strong></span>
              <div className="color-swatches">
                {colors.map((c, i) => (
                  <button
                    key={i}
                    className={`color-swatch ${selectedColor === i ? 'color-swatch--active' : ''}`}
                    style={{ background: c.hex }}
                    onClick={() => setSelectedColor(i)}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="product-option">
              <span className="product-option__label">Size</span>
              <div className="size-grid">
                {sizes.map(s => (
                  <button
                    key={s}
                    className={`size-btn ${selectedSize === s ? 'size-btn--active' : ''}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + CTA */}
            <div className="product-actions">
              <div className="qty-control">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="qty-btn">−</button>
                <span className="qty-val">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="qty-btn">+</button>
              </div>
              <button
                className={`btn btn-primary product-add-btn ${added ? 'product-add-btn--added' : ''}`}
                onClick={handleAddToCart}
              >
                {added ? '✓ Added to Bag' : 'Add to Bag'}
              </button>
              <button className="btn btn-ghost" onClick={() => navigate('checkout')}>Buy Now</button>
            </div>

            {/* AI Insight card */}
            <div className="glass product-ai-insight">
              <div className="ai-chip"><span className="sparkle">✦</span> AI Stylist Insight</div>
              <p>This blazer pairs exceptionally well with your saved Draped Wide-Leg Trousers and the Minimalist Tote, creating a sophisticated workwear look that scores 97% on your style profile.</p>
              <button className="btn btn-ghost" style={{ fontSize: '0.8rem', padding: '7px 16px' }} onClick={() => navigate('stylist')}>
                View Full Outfit →
              </button>
            </div>

            {/* Meta */}
            <div className="product-meta">
              {[
                ['Material', '72% Wool, 18% Nylon, 10% Cashmere'],
                ['Fit', 'Structured, Modern'],
                ['Origin', 'Made in Italy'],
                ['Carbon', 'Neutral Certified'],
              ].map(([k, v]) => (
                <div key={k} className="product-meta__row">
                  <span className="product-meta__key">{k}</span>
                  <span className="product-meta__val">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        <section className="section related">
          <div className="related__header">
            <h2>Complete the Look</h2>
            <div className="ai-chip"><span className="sparkle">✦</span> AI Curated</div>
          </div>
          <div className="related__grid">
            {related.map(p => (
              <div key={p.id} className="card related-card">
                <div className="related-card__img">
                  <img src={p.img} alt={p.name} />
                </div>
                <div className="related-card__info">
                  <span className="related-card__brand">{p.brand}</span>
                  <span className="related-card__name">{p.name}</span>
                  <span className="related-card__price">${p.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductPage;
