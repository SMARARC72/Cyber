import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;

    if (!section || !image) return;

    const ctx = gsap.context(() => {
      // Initial states
      gsap.set('.hero-dress', { opacity: 0, y: 100 });
      gsap.set('.hero-loud', { opacity: 0, y: -100 });
      gsap.set('.hero-sub', { opacity: 0 });
      gsap.set('.hero-cta', { opacity: 0, scale: 0 });
      gsap.set(image, { scale: 1.2, opacity: 0 });

      // Entrance timeline
      const tl = gsap.timeline({ delay: 0.5 });

      tl.to(image, {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: 'power2.out',
      })
      .to('.hero-dress', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=1')
      .to('.hero-loud', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.6')
      .to('.hero-sub', {
        opacity: 1,
        duration: 1,
        ease: 'none',
      }, '-=0.4')
      .to('.hero-cta', {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: 'back.out(1.7)',
      }, '-=0.5');

      // Scroll parallax
      gsap.to('.hero-dress', {
        y: -150,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-loud', {
        y: 150,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(image, {
        y: 100,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Mouse move handler for distortion effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-edge-void grid-bg"
    >
      {/* Noise overlay */}
      <div className="absolute inset-0 noise pointer-events-none" />
      
      {/* Scanlines */}
      <div className="absolute inset-0 scanlines pointer-events-none opacity-30" />

      {/* Background Image with distortion */}
      <div
        ref={imageRef}
        className="absolute inset-0"
        style={{
          transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
          transition: 'transform 0.3s ease-out',
        }}
      >
        <img
          src="/hero-main.jpg"
          alt="Cyberpunk fashion"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-edge-void via-edge-void/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-edge-void/80 via-transparent to-edge-void/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full min-h-screen flex flex-col justify-center items-center px-6">
        {/* Main Headline */}
        <div className="text-center">
          <h1 className="hero-dress font-display text-[20vw] md:text-[15vw] leading-none text-edge-white tracking-tighter">
            DRESS
          </h1>
          <h1 className="hero-loud font-display text-[20vw] md:text-[15vw] leading-none text-neon-cyan tracking-tighter -mt-4 md:-mt-8">
            LOUD
          </h1>
        </div>

        {/* Subheadline */}
        <p className="hero-sub font-mono text-sm md:text-base text-edge-ghost tracking-widest mt-8 max-w-md text-center">
          PREMIUM GEAR FOR THE NEXT GENERATION OF STYLE ICONS
        </p>

        {/* CTA */}
        <Link
          to="/shop"
          className="hero-cta mt-12 btn-cyber group"
        >
          <span className="relative z-10">ENTER THE DROP</span>
        </Link>

        {/* Decorative elements */}
        <div className="absolute bottom-10 left-6 font-mono text-xs text-edge-ghost">
          <span className="text-edge-cyan">{'>'}</span> EST. 2018
        </div>
        <div className="absolute bottom-10 right-6 font-mono text-xs text-edge-ghost">
          HOUSTON <span className="text-edge-magenta">|</span> LAS VEGAS
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-20 left-6 w-20 h-20 border-l-2 border-t-2 border-edge-cyan/30" />
      <div className="absolute top-20 right-6 w-20 h-20 border-r-2 border-t-2 border-edge-magenta/30" />
      <div className="absolute bottom-20 left-6 w-20 h-20 border-l-2 border-b-2 border-edge-magenta/30" />
      <div className="absolute bottom-20 right-6 w-20 h-20 border-r-2 border-b-2 border-edge-cyan/30" />
    </section>
  );
}
