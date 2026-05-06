import { useState } from 'react';
import './index.css';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import StylistPage from './pages/StylistPage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  const [page, setPage] = useState('home');

  const navigate = (target) => {
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const noFooterPages = ['checkout'];
  const noNavbarPages = [];

  const renderPage = () => {
    switch (page) {
      case 'home':     return <HomePage navigate={navigate} />;
      case 'shop':     return <ShopPage navigate={navigate} />;
      case 'product':  return <ProductPage navigate={navigate} />;
      case 'stylist':  return <StylistPage navigate={navigate} />;
      case 'checkout': return <CheckoutPage navigate={navigate} />;
      default:         return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="app">
      {!noNavbarPages.includes(page) && (
        <Navbar currentPage={page} navigate={navigate} cartCount={2} />
      )}

      <main className="app__main">
        {renderPage()}
      </main>

      {!noFooterPages.includes(page) && (
        <Footer navigate={navigate} />
      )}
    </div>
  );
}

export default App;
