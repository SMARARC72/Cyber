import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stores = [
  {
    name: 'Houston',
    location: 'Rice Village',
    address: '2400 University Blvd, Houston, TX 77005',
    phone: '(713) 555-0123',
    hours: 'Mon-Sat: 10am-7pm\nSun: 12pm-6pm',
    image: '/store-houston.jpg',
  },
  {
    name: 'Las Vegas',
    location: 'Forum Shops',
    address: '3500 Las Vegas Blvd S, Las Vegas, NV 89109',
    phone: '(702) 555-0456',
    hours: 'Mon-Sun: 10am-9pm',
    image: '/store-vegas.jpg',
  },
];

export default function StoreLocations() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cards = cardsRef.current;

    if (!section || !heading || !cards) return;

    const ctx = gsap.context(() => {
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

      const cardElements = cards.querySelectorAll('.store-card');
      cardElements.forEach((card) => {
        const img = card.querySelector('img');
        
        gsap.fromTo(
          card,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Parallax for inner image
        if (img) {
          gsap.to(img, {
            y: 50,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32 bg-pj-dark"
    >
      <div className="w-full px-6 lg:px-12">
        <div ref={headingRef} className="text-center mb-16">
          <span className="text-pj-gold text-sm tracking-[0.3em] uppercase mb-4 block">
            Visit Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-pj-cream mb-4">
            Our Boutiques
          </h2>
          <p className="text-pj-taupe max-w-2xl mx-auto">
            Experience ParkerJoe in person. Visit one of our boutique locations 
            for personalized styling and exclusive in-store offerings.
          </p>
        </div>

        {/* Store Cards */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 gap-8 lg:gap-12"
        >
          {stores.map((store) => (
            <div
              key={store.name}
              className="store-card group bg-pj-surface rounded-lg overflow-hidden border border-pj-gold/20 hover:border-pj-gold/50 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={store.image}
                  alt={`${store.name} Store`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pj-dark via-pj-dark/40 to-transparent" />
                
                {/* Location Badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-pj-gold text-pj-dark text-sm font-bold px-4 py-2 rounded-sm">
                    {store.location}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <h3 className="font-display text-2xl lg:text-3xl text-pj-cream mb-6">
                  {store.name}
                </h3>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-pj-gold mt-0.5 flex-shrink-0" />
                    <p className="text-pj-taupe">{store.address}</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-pj-gold mt-0.5 flex-shrink-0" />
                    <p className="text-pj-taupe whitespace-pre-line">{store.hours}</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-pj-gold mt-0.5 flex-shrink-0" />
                    <p className="text-pj-taupe">{store.phone}</p>
                  </div>
                </div>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(store.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-pj-gold hover:text-pj-cream transition-colors"
                >
                  <span className="text-sm font-medium">Get Directions</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* In-Store Services */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { title: 'Personal Styling', desc: 'Free consultations' },
            { title: 'Gift Wrapping', desc: 'Complimentary service' },
            { title: 'Size Exchanges', desc: 'Hassle-free returns' },
            { title: 'Private Events', desc: 'Book your party' },
          ].map((service) => (
            <div
              key={service.title}
              className="text-center p-6 bg-pj-surface rounded-lg border border-pj-gold/10"
            >
              <h4 className="font-display text-lg text-pj-cream mb-1">{service.title}</h4>
              <p className="text-sm text-pj-taupe">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
