import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const collections = [
  {
    name: 'New Arrivals',
    itemCount: 48,
    image: '/collection-new.jpg',
    href: '/shop?collection=new',
  },
  {
    name: 'Formal Wear',
    itemCount: 32,
    image: '/collection-formal.jpg',
    href: '/shop?collection=formal',
  },
  {
    name: 'Casual Elegance',
    itemCount: 56,
    image: '/collection-casual.jpg',
    href: '/shop?collection=casual',
  },
  {
    name: 'Western Heritage',
    itemCount: 24,
    image: '/collection-western.jpg',
    href: '/shop?collection=western',
  },
  {
    name: 'Resort Collection',
    itemCount: 18,
    image: '/collection-resort.jpg',
    href: '/shop?collection=resort',
  },
];

export default function FeaturedCollections() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const scrollContainer = scrollContainerRef.current;

    if (!section || !heading || !scrollContainer) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        heading,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      const cards = scrollContainer.querySelectorAll('.collection-card');
      gsap.fromTo(
        cards,
        { y: 80, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: scrollContainer,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32 bg-pj-dark overflow-hidden"
    >
      <div className="w-full px-6 lg:px-12 mb-12">
        <div ref={headingRef} className="flex items-end justify-between">
          <div>
            <span className="text-pj-gold text-sm tracking-[0.3em] uppercase mb-4 block">
              Curated Selections
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-pj-cream">
              Featured Collections
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden md:flex items-center gap-2 text-pj-gold hover:text-pj-cream transition-colors group"
          >
            <span className="text-sm font-medium tracking-wide">View All</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 px-6 lg:px-12 overflow-x-auto pb-8 scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {collections.map((collection, index) => (
          <Link
            key={collection.name}
            to={collection.href}
            className="collection-card group flex-shrink-0 w-[320px] md:w-[380px] lg:w-[420px]"
          >
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden mb-5">
              <img
                src={collection.image}
                alt={collection.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-pj-dark via-pj-dark/20 to-transparent" />
              
              {/* Collection number */}
              <div className="absolute top-4 left-4">
                <span className="text-pj-gold/60 font-display text-6xl">
                  0{index + 1}
                </span>
              </div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-2xl lg:text-3xl text-pj-cream mb-2 group-hover:text-pj-gold transition-colors">
                  {collection.name}
                </h3>
                <p className="text-pj-taupe text-sm mb-4">
                  {collection.itemCount} Items
                </p>
                <span className="inline-flex items-center gap-2 text-pj-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
