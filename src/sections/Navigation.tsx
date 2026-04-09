import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

interface NavigationProps {
  onCartClick: () => void;
}

const navLinks = [
  { name: 'SHOP', href: '/shop' },
  { name: 'DROPS', href: '/shop' },
  { name: 'STYLE_LAB', href: '/style-lab' },
  { name: 'POSSE', href: '/the-posse' },
  { name: 'STORY', href: '/our-story' },
  { name: 'STORES', href: '/stores' },
];

export default function Navigation({ onCartClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [glitchText, setGlitchText] = useState('PJ');
  const navRef = useRef<HTMLElement>(null);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Entrance animation
    const tl = gsap.timeline({ delay: 0.3 });
    
    tl.fromTo(
      '.nav-logo',
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, ease: 'steps(5)' }
    )
    .fromTo(
      '.nav-link',
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo(
      '.nav-icon',
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.3, stagger: 0.1, ease: 'back.out(1.7)' },
      '-=0.2'
    );
  }, []);

  // Glitch effect for logo
  const handleLogoHover = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';
    let iterations = 0;
    const interval = setInterval(() => {
      setGlitchText(
        'PJ'
          .split('')
          .map((_, index) => {
            if (index < iterations) return 'PJ'[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );
      iterations += 1 / 3;
      if (iterations >= 3) {
        clearInterval(interval);
        setGlitchText('PJ');
      }
    }, 30);
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-edge-void/90 backdrop-blur-md border-b border-edge-cyan/30'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link 
              to="/" 
              className="nav-logo relative"
              onMouseEnter={handleLogoHover}
            >
              <span className="font-display text-3xl lg:text-4xl tracking-wider text-edge-white glitch" data-text={glitchText}>
                {glitchText}
              </span>
              <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-edge-cyan via-edge-magenta to-edge-cyan" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="nav-link group relative font-mono text-sm tracking-widest text-edge-ghost hover:text-edge-cyan transition-colors duration-300"
                >
                  <span className="opacity-0 group-hover:opacity-100 text-edge-cyan transition-opacity">[</span>
                  {link.name}
                  <span className="opacity-0 group-hover:opacity-100 text-edge-cyan transition-opacity">]</span>
                </Link>
              ))}
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-5">
              <button
                className="nav-icon p-2 text-edge-ghost hover:text-edge-cyan transition-colors duration-300"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={onCartClick}
                className="nav-icon p-2 relative text-edge-ghost hover:text-edge-cyan transition-colors duration-300"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-edge-cyan text-edge-void text-xs font-mono font-bold flex items-center justify-center animate-pulse-neon">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden nav-icon p-2 text-edge-white"
                aria-label="Menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen ? 'visible' : 'invisible'
        }`}
      >
        <div
          className={`absolute inset-0 bg-edge-void/95 backdrop-blur-xl transition-opacity duration-500 ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 w-full max-w-sm h-full bg-edge-surface border-l border-edge-cyan/30 transition-transform duration-500 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 pt-24">
            <div className="space-y-6">
              {navLinks.map((link, index) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block font-mono text-2xl text-edge-white hover:text-edge-cyan transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className="text-edge-cyan">{'>'}</span> {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
