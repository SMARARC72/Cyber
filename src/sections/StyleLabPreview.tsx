import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const bootSequence = [
  '> INITIALIZING STYLE_LAB...',
  '> LOADING AI MODULES...',
  '> CONNECTING TO DATABASE...',
  '> SYSTEM READY.',
];

export default function StyleLabPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const [bootLines, setBootLines] = useState<string[]>([]);
  const [showPrompt, setShowPrompt] = useState(false);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || hasAnimated.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 70%',
        onEnter: () => {
          if (hasAnimated.current) return;
          hasAnimated.current = true;
          
          let lineIndex = 0;
          const interval = setInterval(() => {
            if (lineIndex < bootSequence.length) {
              setBootLines(prev => [...prev, bootSequence[lineIndex]]);
              lineIndex++;
            } else {
              clearInterval(interval);
              setTimeout(() => setShowPrompt(true), 500);
            }
          }, 400);
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-edge-void overflow-hidden"
    >
      {/* Simplified grid background */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 240, 255, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(0, 240, 255, 0.3) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 w-full min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl w-full">
          {/* Terminal Window */}
          <div className="bg-edge-surface border border-edge-cyan/30 rounded-sm overflow-hidden shadow-neon">
            {/* Terminal Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-edge-void border-b border-edge-cyan/30">
              <div className="w-3 h-3 rounded-full bg-edge-magenta" />
              <div className="w-3 h-3 rounded-full bg-edge-cyan" />
              <div className="w-3 h-3 rounded-full bg-edge-lime" />
              <span className="ml-4 font-mono text-xs text-edge-ghost">STYLE_LAB.exe</span>
            </div>

            {/* Terminal Content */}
            <div className="p-6 md:p-10 min-h-[400px]">
              {/* Boot Sequence */}
              <div className="font-mono text-sm space-y-2 mb-8">
                {bootLines.map((line, index) => (
                  <div 
                    key={index} 
                    className={`${
                      line.includes('READY') ? 'text-edge-lime' : 'text-edge-cyan'
                    }`}
                  >
                    {line}
                  </div>
                ))}
              </div>

              {/* Main Content */}
              {showPrompt && (
                <div className="animate-fade-in">
                  <h2 className="font-display text-5xl md:text-7xl text-edge-white mb-4">
                    STYLE<span className="text-neon-cyan">_LAB</span>
                  </h2>
                  
                  <p className="font-mono text-edge-ghost mb-8 max-w-lg">
                    AI-POWERED STYLING ENGINE. TELL US WHAT YOU NEED. WE&apos;LL CURATE THE PERFECT LOOK.
                  </p>

                  {/* Sample Commands */}
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 font-mono text-sm">
                      <span className="text-edge-cyan">{'>'}</span>
                      <span className="text-edge-ghost">FIRST_COMMUNION_OUTFIT.exe</span>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-sm">
                      <span className="text-edge-cyan">{'>'}</span>
                      <span className="text-edge-ghost">WEDDING_GUEST_STYLE.exe</span>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-sm">
                      <span className="text-edge-cyan">{'>'}</span>
                      <span className="text-edge-ghost">RODEO_SEASON_GEAR.exe</span>
                    </div>
                  </div>

                  {/* Cursor */}
                  <div className="flex items-center gap-2 font-mono text-edge-cyan">
                    <span>{'>'}</span>
                    <span className="cursor-blink">_</span>
                  </div>

                  {/* CTA */}
                  <Link
                    to="/style-lab"
                    className="inline-block mt-8 btn-cyber"
                  >
                    LAUNCH STYLE_LAB
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { value: '10K+', label: 'OUTFITS CURATED' },
              { value: '99%', label: 'SATISFACTION' },
              { value: '<2s', label: 'RESPONSE TIME' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-4 border border-edge-cyan/20">
                <div className="font-display text-3xl text-edge-cyan">{stat.value}</div>
                <div className="font-mono text-xs text-edge-ghost mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
