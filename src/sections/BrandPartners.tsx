import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const brands = [
  { name: 'NOLA_TAWK', code: 'NT' },
  { name: 'SALTWATER_BOYS', code: 'SB' },
  { name: 'PROPERLY_TIED', code: 'PT' },
  { name: 'FIELDSTONE', code: 'FS' },
  { name: 'PRODOH', code: 'PD' },
  { name: 'LITTLE_ENGLISH', code: 'LE' },
  { name: 'BAILEY_BOYS', code: 'BB' },
  { name: 'J_BAILEY', code: 'JB' },
];

export default function BrandPartners() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.brands-heading',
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

      // Animate brand cards
      gsap.fromTo(
        '.brand-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.05,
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

  return (
    <section
      ref={sectionRef}
      className="relative py-20 bg-edge-void overflow-hidden"
    >
      {/* Section Header */}
      <div className="brands-heading text-center mb-12 px-6">
        <span className="font-mono text-xs text-edge-cyan tracking-widest">{'//'} PARTNERS</span>
        <h2 className="font-display text-5xl md:text-7xl text-edge-white mt-2">
          THE<span className="text-neon-cyan">_</span>CREW
        </h2>
      </div>

      {/* Brand Grid - Simplified from marquee */}
      <div className="px-6">
        <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="brand-card group cursor-pointer"
            >
              <div className="relative w-32 h-32 md:w-40 md:h-40 border border-edge-cyan/20 flex items-center justify-center transition-all duration-300 group-hover:border-edge-cyan group-hover:shadow-neon group-hover:bg-edge-cyan/5">
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-edge-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-edge-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-edge-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-edge-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="text-center">
                  <span className="font-display text-3xl md:text-4xl text-edge-ghost group-hover:text-edge-cyan transition-colors">
                    {brand.code}
                  </span>
                </div>
              </div>
              <p className="text-center font-mono text-xs text-edge-ghost mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {brand.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="flex justify-center mt-12">
        <div className="flex items-center gap-4">
          <div className="w-20 h-px bg-gradient-to-r from-transparent to-edge-cyan" />
          <span className="font-mono text-xs text-edge-ghost">40+ BRANDS</span>
          <div className="w-20 h-px bg-gradient-to-l from-transparent to-edge-cyan" />
        </div>
      </div>
    </section>
  );
}
