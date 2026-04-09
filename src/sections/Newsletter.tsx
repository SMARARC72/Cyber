import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.newsletter-content',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    
    // Animate progress bar
    gsap.to({}, {
      duration: 1.5,
      onUpdate: function() {
        setProgress(this.progress() * 100);
      },
      onComplete: () => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      },
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[60vh] bg-edge-void py-20 px-6 grid-bg flex items-center justify-center"
    >
      <div className="newsletter-content max-w-2xl w-full">
        {!isSubmitted ? (
          <>
            <div className="text-center mb-10">
              <span className="font-mono text-xs text-edge-cyan tracking-widest">{'//'} SYSTEM_OVERRIDE</span>
              <h2 className="font-display text-5xl md:text-7xl text-edge-white mt-2">
                JOIN THE<span className="text-neon-cyan">_</span>NETWORK
              </h2>
              <p className="font-mono text-edge-ghost mt-4">
                GET EXCLUSIVE DROPS, EARLY ACCESS, AND MEMBER-ONLY DEALS.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="relative">
              {/* Terminal-style input */}
              <div className="relative border border-edge-cyan/30 bg-edge-surface">
                <div className="flex items-center px-4 py-1 border-b border-edge-cyan/30 bg-edge-void">
                  <span className="font-mono text-xs text-edge-ghost">INPUT_EMAIL_ADDRESS</span>
                </div>
                <div className="flex items-center p-4">
                  <span className="font-mono text-edge-cyan mr-2">{'>'}</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 bg-transparent font-mono text-edge-white placeholder:text-edge-ghost/50 focus:outline-none"
                    required
                  />
                </div>

                {/* Progress bar (hidden by default) */}
                {isSubmitting && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-edge-void">
                    <div 
                      className="h-full bg-edge-cyan transition-all duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-4 btn-cyber disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'UPLOADING...' : 'INITIALIZE'}
              </button>
            </form>

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { value: '10%', label: 'FIRST ORDER' },
                { value: 'EARLY', label: 'ACCESS' },
                { value: 'EXCLUSIVE', label: 'DROPS' },
              ].map((benefit) => (
                <div key={benefit.label} className="text-center p-3 border border-edge-cyan/20">
                  <div className="font-display text-xl text-edge-cyan">{benefit.value}</div>
                  <div className="font-mono text-xs text-edge-ghost">{benefit.label}</div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-edge-lime/20 border border-edge-lime mb-6">
              <Check className="w-10 h-10 text-edge-lime" />
            </div>
            <h2 className="font-display text-4xl text-edge-lime mb-2">
              ACCESS GRANTED
            </h2>
            <p className="font-mono text-edge-ghost">
              WELCOME TO THE NETWORK. CHECK YOUR INBOX FOR CONFIRMATION.
            </p>
            <div className="mt-8 p-4 border border-edge-lime/30 bg-edge-lime/5">
              <p className="font-mono text-sm text-edge-lime">
                {'>'} USE CODE: <span className="text-edge-white">WELCOME10</span> FOR 10% OFF
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
