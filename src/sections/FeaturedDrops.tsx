import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const drops = [
  { id: '1', name: 'STREET_HEAT', items: 24, image: '/collection-street.jpg', tag: 'NEW' },
  { id: '2', name: 'FORMAL_MODE', items: 18, image: '/collection-formal.jpg', tag: 'HOT' },
  { id: '3', name: 'WESTERN_VIBES', items: 12, image: '/collection-western.jpg', tag: 'LIMITED' },
  { id: '4', name: 'TECH_WEAR', items: 32, image: '/collection-tech.jpg', tag: 'NEW' },
  { id: '5', name: 'VOID_DROP', items: 8, image: '/collection-drop.jpg', tag: 'RARE' },
];

export default function FeaturedDrops() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation only - removed problematic horizontal scroll with pin
      gsap.fromTo(
        '.drops-heading',
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Card stagger animation
      gsap.fromTo(
        '.drop-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Check scroll position for button visibility
  const checkScrollPosition = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    
    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth - 10
    );
  };

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;
    
    const scrollAmount = 400;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
    
    setTimeout(checkScrollPosition, 300);
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-edge-void py-20 overflow-hidden"
    >
      {/* Section Header */}
      <div className="drops-heading px-6 mb-12">
        <span className="font-mono text-xs text-edge-cyan tracking-widest">{'//'} FEATURED</span>
        <h2 className="font-display text-6xl md:text-8xl text-edge-white mt-2">
          DROPS
        </h2>
      </div>

      {/* Horizontal Scroll Container with Navigation */}
      <div className="relative">
        {/* Scroll Buttons */}
        <button
          onClick={() => scroll('left')}
          className={`absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-edge-surface border border-edge-cyan/50 flex items-center justify-center transition-all duration-300 hover:bg-edge-cyan hover:text-edge-void ${
            canScrollLeft ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button
          onClick={() => scroll('right')}
          className={`absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-edge-surface border border-edge-cyan/50 flex items-center justify-center transition-all duration-300 hover:bg-edge-cyan hover:text-edge-void ${
            canScrollRight ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScrollPosition}
          className="flex gap-4 px-6 pb-4 overflow-x-auto scrollbar-hide"
          style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {drops.map((drop, index) => (
            <Link
              key={drop.id}
              to="/shop"
              className="drop-card group relative flex-shrink-0 w-[300px] md:w-[380px]"
            >
              {/* Card */}
              <div className="relative aspect-[3/4] overflow-hidden border border-edge-cyan/20 group-hover:border-edge-cyan transition-colors duration-300">
                <img
                  src={drop.image}
                  alt={drop.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* RGB Split overlay on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute inset-0 bg-edge-cyan/10 translate-x-1" />
                  <div className="absolute inset-0 bg-edge-magenta/10 -translate-x-1" />
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-edge-void via-transparent to-transparent" />

                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className={`font-mono text-xs px-3 py-1 ${
                    drop.tag === 'NEW' ? 'bg-edge-cyan text-edge-void' :
                    drop.tag === 'HOT' ? 'bg-edge-magenta text-edge-white' :
                    drop.tag === 'RARE' ? 'bg-edge-lime text-edge-void' :
                    'bg-edge-white text-edge-void'
                  }`}>
                    {drop.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="font-mono text-xs text-edge-ghost">0{index + 1}</span>
                  <h3 className="font-display text-4xl text-edge-white group-hover:text-edge-cyan transition-colors mt-1">
                    {drop.name}
                  </h3>
                  <p className="font-mono text-sm text-edge-ghost mt-2">
                    {drop.items} ITEMS
                  </p>
                  
                  {/* COP button */}
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-block font-mono text-sm text-edge-cyan border border-edge-cyan px-4 py-2 hover:bg-edge-cyan hover:text-edge-void transition-colors">
                      {'>'} COP NOW
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="text-center mt-8 font-mono text-xs text-edge-ghost">
        <span className="animate-pulse">{'<<'} SWIPE OR CLICK TO EXPLORE {'>>'}</span>
      </div>
    </section>
  );
}
