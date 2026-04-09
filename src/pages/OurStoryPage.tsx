import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { year: '2018', title: 'THE BEGINNING', desc: 'FIRST BOUTIQUE OPENS IN HOUSTON' },
  { year: '2019', title: 'EXPANSION', desc: '20+ PREMIUM BRANDS ADDED' },
  { year: '2021', title: 'LAS VEGAS', desc: 'SECOND LOCATION AT FORUM SHOPS' },
  { year: '2023', title: 'THE POSSE', desc: 'MEMBERSHIP PROGRAM LAUNCHED' },
  { year: '2024', title: 'DIGITAL', desc: 'STYLE_LAB AI INTRODUCED' },
];

export default function OurStoryPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-item',
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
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
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <span className="font-mono text-xs text-edge-cyan tracking-widest">{'//'} ORIGIN</span>
            <h1 className="font-display text-6xl md:text-7xl text-edge-white mt-2">
              THE<span className="text-neon-cyan">_</span>STORY
            </h1>
            <p className="font-mono text-edge-ghost mt-6 leading-relaxed">
              PARKERJOE WAS BORN FROM A SIMPLE BELIEF: BOYS DESERVE CLOTHING THAT MAKES 
              THEM FEEL CONFIDENT, STYLISH, AND CELEBRATED. WHAT STARTED AS A SMALL 
              BOUTIQUE HAS GROWN INTO A MOVEMENT.
            </p>
            <div className="flex gap-8 mt-8">
              <div>
                <p className="font-display text-4xl text-edge-cyan">2018</p>
                <p className="font-mono text-xs text-edge-ghost">FOUNDED</p>
              </div>
              <div>
                <p className="font-display text-4xl text-edge-cyan">2</p>
                <p className="font-mono text-xs text-edge-ghost">LOCATIONS</p>
              </div>
              <div>
                <p className="font-display text-4xl text-edge-cyan">40+</p>
                <p className="font-mono text-xs text-edge-ghost">BRANDS</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] border border-edge-cyan/20 overflow-hidden">
              <img
                src="/founder-story.jpg"
                alt="Founder"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div ref={sectionRef} className="max-w-3xl mx-auto">
          <h2 className="font-display text-4xl text-edge-white text-center mb-12">
            THE<span className="text-neon-cyan">_</span>JOURNEY
          </h2>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-edge-cyan/30" />
            <div className="space-y-8">
              {milestones.map((milestone) => (
                <div key={milestone.year} className="timeline-item relative pl-8">
                  <div className="absolute left-0 top-2 w-2 h-2 bg-edge-cyan -translate-x-1/2" />
                  <p className="font-display text-3xl text-edge-cyan">{milestone.year}</p>
                  <h3 className="font-mono text-lg text-edge-white mt-1">{milestone.title}</h3>
                  <p className="font-mono text-sm text-edge-ghost">{milestone.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
