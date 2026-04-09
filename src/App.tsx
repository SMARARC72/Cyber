import { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './sections/Navigation';
import Footer from './sections/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import StyleLabPage from './pages/StyleLabPage';
import PossePage from './pages/PossePage';
import OurStoryPage from './pages/OurStoryPage';
import GiftGuidePage from './pages/GiftGuidePage';
import StoresPage from './pages/StoresPage';
import NotFoundPage from './pages/NotFoundPage';
import { CartProvider } from './context/CartContext';
import CartDrawer from './components/CartDrawer';
import { useState } from 'react';
// import CustomCursor from './components/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

// ScrollTrigger cleanup wrapper component
function ScrollTriggerCleanup() {
  const location = useLocation();

  useEffect(() => {
    // Kill all ScrollTriggers on route change
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    
    // Refresh ScrollTrigger after a short delay to ensure DOM is ready
    const timeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    // Scroll to top on route change
    window.scrollTo(0, 0);

    return () => clearTimeout(timeout);
  }, [location.pathname]);

  return null;
}

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    // Configure ScrollTrigger for better performance
    ScrollTrigger.defaults({
      toggleActions: 'play none none reverse',
    });
    
    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    // Handle visibility change to prevent issues when tab is inactive
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        ScrollTrigger.refresh();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <CartProvider>
      <Router>
        <ScrollTriggerCleanup />
        <div className="min-h-screen bg-edge-void relative">
          {/* Custom cursor disabled for stability */}
          {/* <CustomCursor /> */}
          <Navigation onCartClick={() => setIsCartOpen(true)} />
          <main className="relative">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/style-lab" element={<StyleLabPage />} />
              <Route path="/the-posse" element={<PossePage />} />
              <Route path="/our-story" element={<OurStoryPage />} />
              <Route path="/gift-guide" element={<GiftGuidePage />} />
              <Route path="/stores" element={<StoresPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
