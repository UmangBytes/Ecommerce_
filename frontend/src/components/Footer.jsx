import './Footer.css';

const Footer = ({ navigate }) => (
  <footer className="footer">
    <div className="container footer__inner">
      <div className="footer__brand">
        <button className="footer__logo" onClick={() => navigate('home')}>
          <span className="footer__logo-mark">✦</span> AURA AI
        </button>
        <p className="footer__tagline">Quietly intelligent. Perfectly styled.</p>
      </div>

      <nav className="footer__links">
        <div className="footer__col">
          <span className="footer__col-title">Explore</span>
          <button onClick={() => navigate('home')}>Discovery</button>
          <button onClick={() => navigate('shop')}>Shop</button>
          <button onClick={() => navigate('stylist')}>Virtual Stylist</button>
        </div>
        <div className="footer__col">
          <span className="footer__col-title">Company</span>
          <button>Sustainability</button>
          <button>AI Ethics</button>
          <button>Careers</button>
        </div>
        <div className="footer__col">
          <span className="footer__col-title">Support</span>
          <button>Shipping &amp; Returns</button>
          <button>Privacy Policy</button>
          <button>Terms of Service</button>
        </div>
      </nav>
    </div>
    <div className="footer__bottom">
      <div className="container">
        <span>© 2026 AURA AI. All rights reserved.</span>
        <span className="footer__made">Made with ✦ intelligence</span>
      </div>
    </div>
  </footer>
);

export default Footer;
