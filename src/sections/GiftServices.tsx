import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, Gift, ClipboardList, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    name: 'Personal Shopping',
    description: 'One-on-one styling sessions with our expert team. Whether in-store or virtual, we help you find the perfect pieces.',
    icon: User,
  },
  {
    name: 'Luxury Gift Wrapping',
    description: 'Complimentary premium packaging for every occasion. Navy boxes, gold ribbon, and handwritten cards.',
    icon: Gift,
  },
  {
    name: 'Gift Registry',
    description: 'Create the perfect wishlist for baby showers, birthdays, and special milestones. Share with family and friends.',
    icon: ClipboardList,
  },
];

export default function GiftServices() {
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

      const cardElements = cards.querySelectorAll('.service-card');
      gsap.fromTo(
        cardElements,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cards,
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
      className="py-24 lg:py-32 bg-pj-dark"
    >
      <div className="w-full px-6 lg:px-12">
        <div ref={headingRef} className="text-center mb-16">
          <span className="text-pj-gold text-sm tracking-[0.3em] uppercase mb-4 block">
            White Glove Service
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-pj-cream mb-4">
            The ParkerJoe Experience
          </h2>
          <p className="text-pj-taupe max-w-2xl mx-auto">
            Beyond exceptional clothing, we offer services designed to make 
            every moment memorable.
          </p>
        </div>

        {/* Service Cards */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.name}
                className="service-card group bg-pj-surface border border-pj-gold/20 rounded-lg p-8 hover:border-pj-gold/50 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-pj-gold/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-pj-gold/20 transition-colors">
                  <Icon className="w-8 h-8 text-pj-gold" />
                </div>
                
                <h3 className="font-display text-2xl text-pj-cream mb-4 group-hover:text-pj-gold transition-colors">
                  {service.name}
                </h3>
                
                <p className="text-pj-taupe leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <Link
                  to="/gift-guide"
                  className="inline-flex items-center gap-2 text-pj-gold hover:text-pj-cream transition-colors group/link"
                >
                  <span className="text-sm font-medium">Learn More</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Gift Card CTA */}
        <div className="mt-16 bg-gradient-to-r from-pj-forest to-pj-surface rounded-lg p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 border border-pj-gold/20">
          <div className="text-center lg:text-left">
            <h3 className="font-display text-2xl lg:text-3xl text-pj-cream mb-2">
              Not sure what to choose?
            </h3>
            <p className="text-pj-taupe">
              Give the gift of choice with a ParkerJoe gift card.
            </p>
          </div>
          <Link
            to="/gift-guide"
            className="btn-luxury rounded-sm whitespace-nowrap"
          >
            Shop Gift Cards
          </Link>
        </div>
      </div>
    </section>
  );
}
