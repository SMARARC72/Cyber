import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag, Filter } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const categories = ['ALL', 'STREET', 'FORMAL', 'WESTERN', 'TECH'];

const products = [
  { id: '1', name: 'NEON_CARGOS', brand: 'PJ_LABS', price: 145, category: 'STREET', image: '/product-1.jpg' },
  { id: '2', name: 'CYBER_KICKS', brand: 'VOID_WALKERS', price: 198, category: 'STREET', image: '/product-2.jpg' },
  { id: '3', name: 'TECH_PACK', brand: 'DIGITAL_NOMAD', price: 245, category: 'TECH', image: '/product-3.jpg' },
  { id: '4', name: 'STREET_HOODIE', brand: 'PJ_LABS', price: 128, category: 'STREET', image: '/collection-street.jpg' },
  { id: '5', name: 'FORMAL_SUIT', brand: 'NIGHT_CITY', price: 395, category: 'FORMAL', image: '/collection-formal.jpg' },
  { id: '6', name: 'WESTERN_JACKET', brand: 'NEON_COWBOY', price: 268, category: 'WESTERN', image: '/collection-western.jpg' },
  { id: '7', name: 'TECH_JACKET', brand: 'CYBER_WEAR', price: 325, category: 'TECH', image: '/collection-tech.jpg' },
  { id: '8', name: 'VOID_TEE', brand: 'PJ_LABS', price: 68, category: 'STREET', image: '/collection-drop.jpg' },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const { addItem } = useCart();
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProducts = selectedCategory === 'ALL' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const ctx = gsap.context(() => {
      const cards = grid.querySelectorAll('.product-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power3.out',
        }
      );
    }, grid);

    return () => ctx.revert();
  }, [filteredProducts]);

  const handleQuickAdd = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      size: 'M',
      color: 'BLACK',
      image: product.image,
    });
  };

  return (
    <div className="min-h-screen bg-edge-void pt-32 pb-20">
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div className="mb-12">
          <span className="font-mono text-xs text-edge-cyan tracking-widest">{'//'} COLLECTIONS</span>
          <h1 className="font-display text-6xl md:text-8xl text-edge-white mt-2">
            THE<span className="text-neon-cyan">_</span>SHOP
          </h1>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-8 border-b border-edge-cyan/20">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 font-mono text-sm border transition-all ${
                  selectedCategory === cat
                    ? 'bg-edge-cyan text-edge-void border-edge-cyan'
                    : 'border-edge-cyan/30 text-edge-ghost hover:border-edge-cyan hover:text-edge-cyan'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-2 px-4 py-2 border border-edge-cyan/30 text-edge-ghost hover:border-edge-cyan hover:text-edge-cyan transition-colors font-mono text-sm">
            <Filter className="w-4 h-4" />
            FILTER
          </button>
        </div>

        {/* Results Count */}
        <p className="font-mono text-sm text-edge-ghost mb-8">
          {filteredProducts.length} ITEMS FOUND
        </p>

        {/* Product Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1"
        >
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="product-card group relative"
            >
              <div className="relative aspect-[3/4] overflow-hidden border border-edge-cyan/20 group-hover:border-edge-cyan transition-colors">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* RGB Split on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="absolute inset-0 bg-edge-cyan/10 translate-x-1" />
                  <div className="absolute inset-0 bg-edge-magenta/10 -translate-x-1" />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-edge-void via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Quick Add */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleQuickAdd(product);
                  }}
                  className="absolute bottom-4 right-4 w-10 h-10 bg-edge-cyan text-edge-void flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-edge-white"
                >
                  <ShoppingBag className="w-4 h-4" />
                </button>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="font-mono text-xs text-edge-ghost">{product.brand}</p>
                  <h3 className="font-display text-lg text-edge-white">{product.name}</h3>
                  <p className="font-mono text-sm text-edge-cyan">${product.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
