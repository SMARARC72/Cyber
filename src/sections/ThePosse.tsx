import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const tiers = [
  {
    name: 'ROOKIE',
    xp: 'FREE',
    features: [
      'EARLY ACCESS TO DROPS',
      'BIRTHDAY REWARDS',
      'MEMBER EXCLUSIVES',
    ],
  },
  {
    name: 'LEGEND',
    xp: '$500/YR',
    features: [
      'FREE SHIPPING',
      '10% OFF ALL ORDERS',
      'EXCLUSIVE EVENTS',
      'PRIORITY SUPPORT',
    ],
  },
  {
    name: 'ICON',
    xp: '$1000/YR',
    features: [
      'VIP EVENTS',
      'STYLING SESSIONS',
      'LIMITED ACCESS',
      'CONCIERGE LINE',
    ],
  },
];

export default function ThePosse() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        '.posse-heading',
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

      // Cards animation
      gsap.fromTo(
        '.tier-card',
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

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-edge-void py-20 px-6"
    >
      {/* Section Header */}
      <div className="posse-heading text-center mb-16">
        <span className="font-mono text-xs text-edge-cyan tracking-widest">{'//'} MEMBERSHIP</span>
        <h2 className="font-display text-6xl md:text-8xl text-edge-white mt-2">
          THE<span className="text-neon-magenta">_</span>POSSE
        </h2>
        <p className="font-mono text-edge-ghost mt-4 max-w-md mx-auto">
          LEVEL UP. UNLOCK EXCLUSIVE PERKS. JOIN THE ELITE.
        </p>
      </div>

      {/* Tier Cards */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {tiers.map((tier, index) => (
          <div
            key={tier.name}
            className={`tier-card relative bg-edge-surface border border-edge-cyan/20 p-6 transition-all duration-500 hover:-translate-y-2 hover:border-edge-cyan group ${
              index === 1 ? 'md:-mt-4 md:mb-4 border-edge-cyan shadow-neon' : ''
            }`}
          >
            {/* Popular badge */}
            {index === 1 && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-edge-cyan text-edge-void font-mono text-xs px-3 py-1">
                MOST POPULAR
              </div>
            )}

            {/* Tier Header */}
            <div className="text-center mb-6">
              <h3 className="font-display text-4xl text-edge-white group-hover:text-edge-cyan transition-colors">
                {tier.name}
              </h3>
              <p className="font-mono text-sm text-edge-ghost mt-1">{tier.xp}</p>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 font-mono text-sm text-edge-ghost">
                  <span className="text-edge-cyan">{'>'}</span>
                  {feature}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Link
              to="/the-posse"
              className={`block text-center py-3 font-mono text-sm border transition-all duration-300 ${
                index === 1
                  ? 'bg-edge-cyan text-edge-void border-edge-cyan hover:bg-edge-white'
                  : 'border-edge-cyan/30 text-edge-cyan hover:border-edge-cyan hover:bg-edge-cyan/10'
              }`}
            >
              {index === 0 ? 'JOIN FREE' : 'UNLOCK'}
            </Link>

            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-edge-cyan/50" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-edge-cyan/50" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-edge-cyan/50" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-edge-cyan/50" />
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="flex justify-center gap-12 mt-16">
        {[
          { value: '5K+', label: 'MEMBERS' },
          { value: '$50K', label: 'REWARDS GIVEN' },
          { value: '100%', label: 'SATISFACTION' },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="font-display text-3xl text-edge-cyan">{stat.value}</div>
            <div className="font-mono text-xs text-edge-ghost mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
