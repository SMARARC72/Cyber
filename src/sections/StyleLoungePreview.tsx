import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const chatMessages = [
  { type: 'user', text: 'I need an outfit for my son\'s first communion.' },
  { type: 'stylist', text: 'I\'d be delighted to help! For such a special occasion, I recommend our Classic Ivory Suit with silk vest. Would you like me to show you the full ensemble?' },
  { type: 'user', text: 'Yes, and do you have matching shoes?' },
  { type: 'stylist', text: 'Absolutely! Our Patent Leather Oxfords in ivory would complete the look perfectly. I\'ve curated a selection for you.' },
];

export default function StyleLoungePreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [visibleMessages, setVisibleMessages] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;

    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.sl-headline',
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

      gsap.fromTo(
        '.sl-subheadline',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Animate chat messages on scroll
      ScrollTrigger.create({
        trigger: section,
        start: 'top 60%',
        onEnter: () => {
          let count = 0;
          const interval = setInterval(() => {
            count++;
            setVisibleMessages(count);
            if (count >= chatMessages.length) clearInterval(interval);
          }, 400);
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32 bg-gradient-to-b from-pj-dark to-pj-forest/30"
    >
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div ref={contentRef}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-pj-gold/20 rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-pj-gold" />
              </div>
              <span className="text-pj-gold text-sm tracking-[0.3em] uppercase">
                AI-Powered
              </span>
            </div>
            
            <h2 className="sl-headline font-display text-4xl md:text-5xl lg:text-6xl text-pj-cream mb-6">
              Meet Your Personal{' '}
              <span className="text-gold-gradient italic">Stylist</span>
            </h2>
            
            <p className="sl-subheadline text-lg text-pj-taupe mb-8 leading-relaxed max-w-md">
              Our AI-powered stylist understands your needs and curates the perfect 
              selection for any occasion. From first communions to rodeo season, 
              get expert guidance in seconds.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                'Personalized recommendations based on occasion',
                'Size and fit guidance for every brand',
                'Complete outfit curation from head to toe',
                '24/7 availability for styling advice',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-pj-gold rounded-full" />
                  <span className="text-pj-cream/80">{feature}</span>
                </div>
              ))}
            </div>
            
            <Link
              to="/style-lounge"
              className="btn-luxury rounded-sm inline-flex items-center gap-3 group"
            >
              Start Your Style Journey
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Chat Preview */}
          <div className="relative">
            <div className="bg-pj-surface border border-pj-gold/20 rounded-lg p-6 shadow-luxury">
              {/* Chat Header */}
              <div className="flex items-center gap-3 pb-4 border-b border-pj-gold/20 mb-4">
                <div className="w-10 h-10 bg-pj-gold rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-pj-dark" />
                </div>
                <div>
                  <p className="text-pj-cream font-medium">PJ Stylist</p>
                  <p className="text-pj-taupe text-sm">Online</p>
                </div>
              </div>
              
              {/* Chat Messages */}
              <div className="space-y-4 min-h-[280px]">
                {chatMessages.slice(0, visibleMessages).map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-lg ${
                        message.type === 'user'
                          ? 'bg-pj-gold text-pj-dark'
                          : 'bg-pj-forest/50 text-pj-cream border border-pj-gold/20'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                  </div>
                ))}
                
                {visibleMessages < chatMessages.length && (
                  <div className="flex justify-start">
                    <div className="bg-pj-forest/50 px-4 py-3 rounded-lg border border-pj-gold/20">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-pj-gold rounded-full animate-bounce" />
                        <span className="w-2 h-2 bg-pj-gold rounded-full animate-bounce animation-delay-100" />
                        <span className="w-2 h-2 bg-pj-gold rounded-full animate-bounce animation-delay-200" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Chat Input */}
              <div className="mt-4 pt-4 border-t border-pj-gold/20">
                <div className="flex items-center gap-3 bg-pj-dark/50 rounded-full px-4 py-3">
                  <MessageCircle className="w-5 h-5 text-pj-taupe" />
                  <span className="text-pj-taupe text-sm">Type your message...</span>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-pj-gold/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-pj-forest/30 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
