import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useParams, Link } from 'react-router-dom';

const products = [
  { id: '1', name: 'NEON_CARGOS', brand: 'PJ_LABS', price: 145, description: 'CARGO PANTS WITH REFLECTIVE NEON ACCENTS. BUILT FOR THE STREETS.', image: '/product-1.jpg', colors: ['BLACK', 'GRAY'], sizes: ['S', 'M', 'L', 'XL'] },
  { id: '2', name: 'CYBER_KICKS', brand: 'VOID_WALKERS', price: 198, description: 'CHUNKY SOLE SNEAKERS WITH LED DETAILING. WALK INTO THE FUTURE.', image: '/product-2.jpg', colors: ['BLACK', 'WHITE'], sizes: ['7', '8', '9', '10', '11'] },
  { id: '3', name: 'TECH_PACK', brand: 'DIGITAL_NOMAD', price: 245, description: 'WATERPROOF BACKPACK WITH USB CHARGING PORT. CARRY YOUR GEAR.', image: '/product-3.jpg', colors: ['BLACK'], sizes: ['ONE SIZE'] },
];

export default function ProductPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const contentRef = useRef<HTMLDivElement>(null);

  const product = products.find(p => p.id === id) || products[0];

  useEffect(() => {
    if (product.colors.length > 0) setSelectedColor(product.colors[0]);
    if (product.sizes.length > 0) setSelectedSize(product.sizes[0]);
  }, [product]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.product-content',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
      );
    }, content);

    return () => ctx.revert();
  }, []);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      size: selectedSize,
      color: selectedColor,
      image: product.image,
    });
  };

  return (
    <div className="min-h-screen bg-edge-void pt-32 pb-20">
      <div className="w-full px-6 lg:px-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-sm text-edge-ghost mb-8">
          <Link to="/" className="hover:text-edge-cyan">HOME</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/shop" className="hover:text-edge-cyan">SHOP</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-edge-white">{product.name}</span>
        </div>

        <div ref={contentRef} className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="product-content">
            <div className="aspect-[3/4] border border-edge-cyan/20 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="product-content">
            <p className="font-mono text-xs text-edge-cyan tracking-widest">{product.brand}</p>
            <h1 className="font-display text-5xl md:text-6xl text-edge-white mt-2">{product.name}</h1>
            <p className="font-display text-3xl text-edge-cyan mt-4">${product.price}</p>

            <p className="font-mono text-edge-ghost mt-6 leading-relaxed">{product.description}</p>

            {/* Color Selection */}
            {product.colors.length > 1 && (
              <div className="mt-8">
                <label className="font-mono text-xs text-edge-ghost mb-3 block">
                  COLOR: <span className="text-edge-white">{selectedColor}</span>
                </label>
                <div className="flex gap-2">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 font-mono text-sm border transition-all ${
                        selectedColor === color
                          ? 'bg-edge-cyan text-edge-void border-edge-cyan'
                          : 'border-edge-cyan/30 text-edge-ghost hover:border-edge-cyan'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes.length > 1 && (
              <div className="mt-6">
                <label className="font-mono text-xs text-edge-ghost mb-3 block">
                  SIZE: <span className="text-edge-white">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 font-mono text-sm border transition-all ${
                        selectedSize === size
                          ? 'bg-edge-cyan text-edge-void border-edge-cyan'
                          : 'border-edge-cyan/30 text-edge-ghost hover:border-edge-cyan'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity and Add to Cart */}
            <div className="flex gap-4 mt-8">
              <div className="flex items-center border border-edge-cyan/30">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-14 text-edge-ghost hover:text-edge-cyan transition-colors"
                >
                  -
                </button>
                <span className="w-12 text-center font-mono text-edge-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-14 text-edge-ghost hover:text-edge-cyan transition-colors"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 btn-cyber flex items-center justify-center gap-3"
              >
                <ShoppingBag className="w-5 h-5" />
                ADD TO BAG
              </button>
            </div>

            {/* Info */}
            <div className="mt-8 pt-8 border-t border-edge-cyan/20 space-y-4">
              <div className="flex items-center gap-3 font-mono text-sm text-edge-ghost">
                <span className="text-edge-cyan">{'>'}</span>
                FREE SHIPPING OVER $150
              </div>
              <div className="flex items-center gap-3 font-mono text-sm text-edge-ghost">
                <span className="text-edge-cyan">{'>'}</span>
                EASY RETURNS WITHIN 30 DAYS
              </div>
              <div className="flex items-center gap-3 font-mono text-sm text-edge-ghost">
                <span className="text-edge-cyan">{'>'}</span>
                PREMIUM QUALITY MATERIALS
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
