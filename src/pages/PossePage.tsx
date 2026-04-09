import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const tiers = [
  {
    name: 'ROOKIE',
    price: 'FREE',
    color: 'edge-ghost',
    features: [
      'EARLY ACCESS TO DROPS',
      'BIRTHDAY REWARDS',
      'MEMBER EXCLUSIVES',
    ],
  },
  {
    name: 'LEGEND',
    price: '$500/YR',
    color: 'edge-cyan',
    features: [
      'FREE SHIPPING',
      '10% OFF ALL ORDERS',
      'EXCLUSIVE EVENTS',
      'PRIORITY SUPPORT',
    ],
  },
  {
    name: 'ICON',
    price: '$1000/YR',
    color: 'edge-magenta',
    features: [
      'VIP EVENTS',
      'STYLING SESSIONS',
      'LIMITED ACCESS',
      'CONCIERGE LINE',
    ],
  },
];

const faqs = [
  {
    q: 'HOW DO I JOIN?',
    a: 'CREATE AN ACCOUNT AND YOU ARE AUTOMATICALLY A ROOKIE. SPEND $500+ TO BECOME A LEGEND, OR $1000+ TO BECOME AN ICON.',
  },
  {
    q: 'WHEN DO BENEFITS ACTIVATE?',
    a: 'ROOKIE BENEFITS ARE IMMEDIATE. LEGEND AND ICON BENEFITS ACTIVATE ONCE YOU REACH THE SPEND THRESHOLD.',
  },
  {
    q: 'DO BENEFITS EXPIRE?',
    a: 'YOUR TIER STATUS IS REVIEWED ANNUALLY. MAINTAIN YOUR TIER BY REACHING THE SPEND THRESHOLD EACH YEAR.',
  },
];

export default function PossePage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [animatedProgress, setAnimatedProgress] = useState([0, 0, 0]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tier-card',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            onEnter: () => {
              [100, 65, 30].forEach((target, index) => {
                gsap.to({}, {
                  duration: 1.5,
                  delay: index * 0.2,
                  onUpdate: function() {
                    setAnimatedProgress(prev => {
                      const newProgress = [...prev];
                      newProgress[index] = target * this.progress();
                      return newProgress;
                    });
                  },
                });
              });
            },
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
        <div className="text-center mb-20">
          <span className="font-mono text-xs text-edge-cyan tracking-widest">{'//'} MEMBERSHIP</span>
          <h1 className="font-display text-6xl md:text-8xl text-edge-white mt-2">
            THE<span className="text-neon-magenta">_</span>POSSE
          </h1>
          <p className="font-mono text-edge-ghost mt-4 max-w-xl mx-auto">
            LEVEL UP. UNLOCK EXCLUSIVE PERKS. JOIN THE ELITE.
          </p>
        </div>

        {/* Tier Cards */}
        <div ref={sectionRef} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20">
          {tiers.map((tier, index) => (
            <div
              key={tier.name}
              className={`tier-card bg-edge-surface border border-edge-cyan/20 p-6 relative ${
                index === 1 ? 'border-edge-cyan shadow-neon' : ''
              }`}
            >
              {index === 1 && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-edge-cyan text-edge-void font-mono text-xs px-3 py-1">
                  MOST POPULAR
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="font-display text-4xl text-edge-white">{tier.name}</h3>
                <p className="font-mono text-sm text-edge-ghost mt-1">{tier.price}</p>
              </div>

              <div className="mb-6">
                <div className="flex justify-between font-mono text-xs text-edge-ghost mb-1">
                  <span>XP</span>
                  <span>{Math.round(animatedProgress[index])}%</span>
                </div>
                <div className="h-2 bg-edge-void border border-edge-cyan/20">
                  <div
                    className="h-full bg-edge-cyan transition-all"
                    style={{ width: `${animatedProgress[index]}%` }}
                  />
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 font-mono text-sm text-edge-ghost">
                    <Check className="w-4 h-4 text-edge-cyan" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 font-mono text-sm border transition-all ${
                  index === 1
                    ? 'bg-edge-cyan text-edge-void border-edge-cyan hover:bg-edge-white'
                    : 'border-edge-cyan/30 text-edge-cyan hover:border-edge-cyan hover:bg-edge-cyan/10'
                }`}
              >
                {index === 0 ? 'JOIN FREE' : 'UNLOCK'}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl text-edge-white text-center mb-10">
            FAQ
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-edge-surface border border-edge-cyan/20 p-6">
                <h3 className="font-mono text-sm text-edge-cyan mb-2">{faq.q}</h3>
                <p className="font-mono text-sm text-edge-ghost">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
