import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

const products = [
  { id: 'b1', name: 'NEON_CARGOS', brand: 'PJ_LABS', price: 145, image: '/product-1.jpg', featured: true },
  { id: 'b2', name: 'CYBER_KICKS', brand: 'VOID_WALKERS', price: 198, image: '/product-2.jpg', featured: false },
  { id: 'b3', name: 'TECH_PACK', brand: 'DIGITAL_NOMAD', price: 245, image: '/product-3.jpg', featured: false },
  { id: 'b4', name: 'STREET_HOODIE', brand: 'PJ_LABS', price: 128, image: '/collection-street.jpg', featured: false },
  { id: 'b5', name: 'FORMAL_SUIT', brand: 'NIGHT_CITY', price: 395, image: '/collection-formal.jpg', featured: false },
];

export default function BestSellers() {
  const sectionRef = useRef<HTMLElement>(null);
  const { addItem } = useCart();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        '.bestsellers-heading',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Product cards glitch in
      const cards = section.querySelectorAll('.product-card');
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { 
            opacity: 0, 
            clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
          },
          {
            opacity: 1,
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            duration: 0.6,
            delay: index * 0.1,
            ease: 'steps(8)',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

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
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-edge-void py-20 px-6"
    >
      {/* Section Header */}
      <div className="bestsellers-heading mb-12">
        <span className="font-mono text-xs text-edge-cyan tracking-widest">{'//'} TOP_PICKS</span>
        <h2 className="font-display text-6xl md:text-8xl text-edge-white mt-2">
          BEST<span className="text-neon-magenta">_</span>SELLERS
        </h2>
      </div>

      {/* Masonry Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
        {/* Featured Item - Spans 2 columns */}
        <div className="product-card col-span-2 row-span-2 group relative">
          <div className="relative aspect-square overflow-hidden border border-edge-cyan/20 group-hover:border-edge-cyan transition-colors">
            <img
              src={products[0].image}
              alt={products[0].name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            
            {/* RGB Split on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div className="absolute inset-0 bg-edge-cyan/10 translate-x-1" />
              <div className="absolute inset-0 bg-edge-magenta/10 -translate-x-1" />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-edge-void via-transparent to-transparent" />
            
            {/* Badge */}
            <div className="absolute top-4 left-4">
              <span className="font-mono text-xs bg-edge-magenta text-edge-white px-2 py-1">
                #1 HOT
              </span>
            </div>

            {/* Quick Add */}
            <button
              onClick={() => handleQuickAdd(products[0])}
              className="absolute bottom-4 right-4 w-12 h-12 bg-edge-cyan text-edge-void flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-edge-white"
            >
              <ShoppingBag className="w-5 h-5" />
            </button>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="font-mono text-xs text-edge-ghost">{products[0].brand}</p>
              <h3 className="font-display text-3xl text-edge-white group-hover:text-edge-cyan transition-colors">
                {products[0].name}
              </h3>
              <p className="font-mono text-edge-cyan mt-1">${products[0].price}</p>
            </div>
          </div>
        </div>

        {/* Other Items */}
        {products.slice(1).map((product) => (
          <div key={product.id} className="product-card group relative">
            <div className="relative aspect-[3/4] overflow-hidden border border-edge-cyan/20 group-hover:border-edge-cyan transition-colors">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* RGB Split */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="absolute inset-0 bg-edge-cyan/10 translate-x-1" />
                <div className="absolute inset-0 bg-edge-magenta/10 -translate-x-1" />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-edge-void via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Quick Add */}
              <button
                onClick={() => handleQuickAdd(product)}
                className="absolute bottom-4 right-4 w-10 h-10 bg-edge-cyan text-edge-void flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-edge-white"
              >
                <ShoppingBag className="w-4 h-4" />
              </button>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="font-mono text-xs text-edge-ghost">{product.brand}</p>
                <h3 className="font-display text-xl text-edge-white">{product.name}</h3>
                <p className="font-mono text-sm text-edge-cyan">${product.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
