import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const giftCategories = [
  { name: 'BIRTHDAY', desc: 'MAKE IT UNFORGETTABLE', image: '/collection-new.jpg' },
  { name: 'HOLIDAY', desc: 'FESTIVE FINDS', image: '/collection-formal.jpg' },
  { name: 'BABY SHOWER', desc: 'WELCOME THE NEWBIE', image: '/collection-casual.jpg' },
  { name: 'JUST BECAUSE', desc: 'NO REASON NEEDED', image: '/collection-resort.jpg' },
];

const services = [
  { title: 'GIFT CARDS', desc: 'LET THEM CHOOSE', price: 'FROM $25' },
  { title: 'GIFT WRAPPING', desc: 'PREMIUM PACKAGING', price: 'FREE FOR MEMBERS' },
  { title: 'PERSONAL SHOPPING', desc: 'EXPERT GUIDANCE', price: 'FREE' },
];

export default function GiftGuidePage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gift-card',
        { opacity: 0, y: 60 },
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

  return (
    <div className="min-h-screen bg-edge-void pt-32 pb-20">
      <div className="w-full px-6 lg:px-12">
        {/* Hero */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-edge-cyan tracking-widest">{'//'} PERFECT PRESENTS</span>
          <h1 className="font-display text-6xl md:text-8xl text-edge-white mt-2">
            GIFT<span className="text-neon-cyan">_</span>GUIDE
          </h1>
        </div>

        {/* Categories */}
        <div ref={sectionRef} className="grid md:grid-cols-2 gap-4 mb-16">
          {giftCategories.map((cat) => (
            <div
              key={cat.name}
              className="gift-card group relative aspect-[4/3] overflow-hidden border border-edge-cyan/20 cursor-pointer hover:border-edge-cyan transition-colors"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-edge-void via-edge-void/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-3xl text-edge-white group-hover:text-edge-cyan transition-colors">
                  {cat.name}
                </h3>
                <p className="font-mono text-sm text-edge-ghost">{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Services */}
        <div className="mb-16">
          <h2 className="font-display text-3xl text-edge-white text-center mb-8">
            SERVICES
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-edge-surface border border-edge-cyan/20 p-6 hover:border-edge-cyan transition-colors"
              >
                <h3 className="font-mono text-lg text-edge-cyan">{service.title}</h3>
                <p className="font-mono text-sm text-edge-ghost mt-1">{service.desc}</p>
                <p className="font-mono text-sm text-edge-white mt-4">{service.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-edge-surface border border-edge-cyan/20 p-8 text-center">
          <h3 className="font-display text-2xl text-edge-white mb-2">CANNOT DECIDE?</h3>
          <p className="font-mono text-edge-ghost mb-6">GIFT CARDS AVAILABLE IN ANY AMOUNT</p>
          <button className="btn-cyber">SHOP GIFT CARDS</button>
        </div>
      </div>
    </div>
  );
}
