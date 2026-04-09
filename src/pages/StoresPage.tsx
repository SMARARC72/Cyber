import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stores = [
  {
    name: 'HOUSTON',
    location: 'RICE VILLAGE',
    address: '2400 UNIVERSITY BLVD, HOUSTON, TX 77005',
    phone: '(713) 555-0123',
    email: 'HOU@PARKERJOE.COM',
    hours: 'MON-SAT: 10AM-7PM\nSUN: 12PM-6PM',
    image: '/store-houston.jpg',
  },
  {
    name: 'LAS VEGAS',
    location: 'FORUM SHOPS',
    address: '3500 LAS VEGAS BLVD S, LAS VEGAS, NV 89109',
    phone: '(702) 555-0456',
    email: 'LV@PARKERJOE.COM',
    hours: 'MON-SUN: 10AM-9PM',
    image: '/store-vegas.jpg',
  },
];

const services = [
  { title: 'PERSONAL STYLING', desc: 'ONE-ON-ONE SESSIONS' },
  { title: 'GIFT WRAPPING', desc: 'COMPLIMENTARY' },
  { title: 'PRIVATE EVENTS', desc: 'BOOK YOUR PARTY' },
];

export default function StoresPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.store-card',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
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
          <span className="font-mono text-xs text-edge-cyan tracking-widest">{'//'} LOCATIONS</span>
          <h1 className="font-display text-6xl md:text-8xl text-edge-white mt-2">
            THE<span className="text-neon-cyan">_</span>STORES
          </h1>
        </div>

        {/* Store Cards */}
        <div ref={sectionRef} className="grid lg:grid-cols-2 gap-8 mb-16">
          {stores.map((store) => (
            <div key={store.name} className="store-card bg-edge-surface border border-edge-cyan/20 overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img
                  src={store.image}
                  alt={store.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-edge-cyan text-edge-void font-mono text-xs">
                    {store.location}
                  </span>
                </div>
                <h2 className="font-display text-3xl text-edge-white mb-4">{store.name}</h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-edge-cyan mt-1" />
                    <p className="font-mono text-sm text-edge-ghost">{store.address}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-edge-cyan mt-1" />
                    <p className="font-mono text-sm text-edge-ghost whitespace-pre-line">{store.hours}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-edge-cyan mt-1" />
                    <p className="font-mono text-sm text-edge-ghost">{store.phone}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-edge-cyan mt-1" />
                    <p className="font-mono text-sm text-edge-ghost">{store.email}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Services */}
        <div>
          <h2 className="font-display text-3xl text-edge-white text-center mb-8">
            IN-STORE SERVICES
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="text-center p-6 bg-edge-surface border border-edge-cyan/20"
              >
                <h3 className="font-mono text-lg text-edge-cyan">{service.title}</h3>
                <p className="font-mono text-sm text-edge-ghost mt-1">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
