import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ currentPage, navigate, cartCount = 2 }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'home',     label: 'Discovery' },
    { id: 'shop',     label: 'Shop' },
    { id: 'stylist',  label: 'Stylist' },
    { id: 'product',  label: 'Favourites' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <button className="navbar__logo" onClick={() => navigate('home')}>
          <span className="navbar__logo-mark">✦</span>
          <span>AURA AI</span>
        </button>

        {/* Desktop links */}
        <nav className="navbar__links" aria-label="Main navigation">
          {links.map(l => (
            <button
              key={l.id}
              className={`navbar__link ${currentPage === l.id ? 'navbar__link--active' : ''}`}
              onClick={() => navigate(l.id)}
            >
              {l.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          <button className="btn-icon navbar__search-btn" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>

          <button className="btn-icon navbar__fav-btn" aria-label="Wishlist">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>

          <button
            className="btn-icon navbar__cart-btn"
            aria-label="Cart"
            onClick={() => navigate('checkout')}
            style={{ position: 'relative' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            {cartCount > 0 && <span className="badge navbar__cart-badge">{cartCount}</span>}
          </button>

          <button
            className="btn btn-primary navbar__cta"
            onClick={() => navigate('checkout')}
          >
            Checkout
          </button>

          {/* Hamburger */}
          <button
            className="btn-icon navbar__hamburger"
            aria-label="Menu"
            onClick={() => setMenuOpen(v => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {menuOpen
                ? <path d="M18 6L6 18M6 6l12 12"/>
                : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="navbar__mobile-menu">
          {links.map(l => (
            <button
              key={l.id}
              className={`navbar__mobile-link ${currentPage === l.id ? 'navbar__mobile-link--active' : ''}`}
              onClick={() => { navigate(l.id); setMenuOpen(false); }}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
