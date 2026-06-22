"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BorderRotate } from "@/components/ui/BorderRotate";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    desc: "We analyze your business, identify growth bottlenecks, and create a custom technology & design roadmap."
  },
  {
    num: "02",
    title: "Design & Architecture",
    desc: "We craft premium visual identities and architect the technical systems needed for your automations and website."
  },
  {
    num: "03",
    title: "Development & Integration",
    desc: "We build your platform using modern stacks (Next.js) and integrate AI workflows (n8n) into your operations."
  },
  {
    num: "04",
    title: "Launch & Scale",
    desc: "We deploy your systems, optimize for SEO, and begin driving traffic through managed digital growth."
  },
  {
    num: "05",
    title: "Optimization & SEO",
    desc: "We continuously monitor analytics, run A/B tests, and refine your technical SEO to ensure top rankings."
  },
  {
    num: "06",
    title: "Continuous Growth",
    desc: "A long-term partnership where we handle ongoing maintenance, content creation, and iterative AI improvements."
  }
];

export default function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rightColumnRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const cards = gsap.utils.toArray(".process-card") as HTMLElement[];
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${cards.length * 800}`, // Longer scroll distance
          pin: true,
          scrub: 1,
        }
      });

      // SVG Line Draw Animation
      const path = document.querySelector('.process-svg-line') as SVGPathElement;
      if (path) {
        // Fallback for getting total length to avoid issues in some environments
        const length = path.getTotalLength ? path.getTotalLength() : 1000;
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        tl.to(path, { strokeDashoffset: 0, ease: "none", duration: cards.length }, 0);
      }

      // Initially set all cards except the first one off-screen (down)
      gsap.set(cards.slice(1), { yPercent: 120, opacity: 0 });

      cards.forEach((card: any, index) => {
        if (index > 0) {
          // Slide the current card up
          tl.to(card, {
            yPercent: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out"
          }, index); // Absolute timing based on index
          
          // Animate the numbers for active/inactive state
          tl.to(`.step-num-${index}`, { color: "var(--color-brand-secondary)", duration: 0.2 }, index);
          tl.to(`.step-num-${index-1}`, { color: "var(--color-brand-ink)", opacity: 0.05, duration: 0.2 }, index);

          // For the cards BEFORE this one, push them back and scale down slightly
          for (let prev = 0; prev < index; prev++) {
             const scaleAmount = 1 - ((index - prev) * 0.05);
             const yPush = -((index - prev) * 25); 
             
             tl.to(cards[prev], {
                scale: scaleAmount,
                y: yPush,
                opacity: 1 - ((index - prev) * 0.25), 
                duration: 1,
                ease: "power2.out"
             }, index); // Sync with the incoming card
          }
        }
      });

      return () => {};
    });
    
    // Mobile animation
    mm.add("(max-width: 1023px)", () => {
      ScrollTrigger.batch(".process-card-mobile", {
        onEnter: (batch) => gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          stagger: 0.15,
          overwrite: true
        }),
        start: "top 85%"
      });
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="bg-brand-neutral py-24 lg:py-0 lg:h-screen flex items-center relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center h-full">
          
          {/* Left: Sticky Header */}
          <div className="lg:col-span-5 max-w-md lg:self-center">
            <div className="inline-block mb-6 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-ink bg-brand-base border border-brand-ink/10">
              The Blueprint
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tighter text-brand-ink mb-6 leading-[1.05]">
              <span className="font-light">Methodical</span> <br className="hidden sm:block" />
              <span className="font-black italic">architecture.</span>
            </h2>
            <p className="text-lg text-brand-ink/70 leading-relaxed">
              We replace chaos with clarity. Our methodical approach ensures that every website and automation we build directly contributes to your bottom line. Watch how we stack value step-by-step.
            </p>
          </div>

          {/* Right: Scrolling Stacked Cards */}
          <div ref={rightColumnRef} className="lg:col-span-7 relative w-full flex lg:h-[450px]">
            
            {/* Desktop Progress Line - Animated SVG */}
            <div className="hidden lg:block w-12 shrink-0 relative h-full mr-8">
              <svg width="40" height="100%" className="absolute top-0 left-1/2 -translate-x-1/2 h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 40 400">
                <path 
                  d="M 20 0 C 40 100, 0 200, 20 300 C 40 400, 0 500, 20 600" 
                  fill="none" 
                  stroke="var(--color-brand-ink)" 
                  strokeWidth="2" 
                  strokeOpacity="0.05" 
                  vectorEffect="non-scaling-stroke"
                />
                <path 
                  className="process-svg-line" 
                  d="M 20 0 C 40 100, 0 200, 20 300 C 40 400, 0 500, 20 600" 
                  fill="none" 
                  stroke="var(--color-brand-primary)" 
                  strokeWidth="4" 
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* Desktop Steps (absolute, stacked) */}
            <div className="hidden lg:block w-full h-full relative perspective-[1200px]">
              {steps.map((step, i) => (
                <div 
                  key={i} 
                  className="process-card absolute top-10 left-0 w-full flex flex-col justify-center"
                  style={{ zIndex: i + 1, transformOrigin: "top center" }}
                >
                  <div className={`step-num-${i} font-display text-[10rem] font-black leading-none tracking-tighter ${i === 0 ? 'text-brand-secondary' : 'text-brand-ink/5'} opacity-[0.15] absolute -top-8 -right-4 z-0 transition-colors duration-300 pointer-events-none`}>
                    {step.num}
                  </div>
                  
                  <BorderRotate
                    animationMode="auto-rotate"
                    animationSpeed={8}
                    borderWidth={1.5}
                    borderRadius={32}
                    backgroundColor="var(--brand-base)"
                    gradientColors={{
                      primary: 'var(--brand-primary)',
                      secondary: 'var(--brand-tertiary)',
                      accent: 'var(--brand-secondary)'
                    }}
                    className="relative z-10 p-10 lg:p-12 shadow-2xl shadow-brand-ink/5 w-full h-[320px] flex flex-col justify-center transform-gpu"
                  >
                    <h3 className="font-display text-3xl font-bold text-brand-ink mb-4">
                      {step.title}
                    </h3>
                    <p className="text-lg text-brand-ink/70 leading-relaxed">
                      {step.desc}
                    </p>
                  </BorderRotate>
                </div>
              ))}
            </div>

            {/* Mobile Steps (stacked in flex column) */}
            <div className="lg:hidden flex flex-col gap-8 w-full">
              {steps.map((step, i) => (
                <BorderRotate
                  key={i}
                  animationMode="auto-rotate"
                  animationSpeed={8}
                  borderWidth={1.5}
                  borderRadius={32}
                  backgroundColor="var(--brand-base)"
                  gradientColors={{
                    primary: 'var(--brand-primary)',
                    secondary: 'var(--brand-tertiary)',
                    accent: 'var(--brand-secondary)'
                  }}
                  className="process-card-mobile opacity-0 translate-y-8 p-8 shadow-xl shadow-brand-ink/5 relative overflow-hidden"
                >
                  <div className="font-display text-[6rem] font-black leading-none tracking-tighter text-brand-ink/5 opacity-30 absolute -top-4 -right-2 z-0 pointer-events-none">
                    {step.num}
                  </div>
                  <div className="relative z-10">
                    <div className="text-brand-secondary font-bold mb-2">{step.num}</div>
                    <h3 className="font-display text-2xl font-bold text-brand-ink mb-3">
                      {step.title}
                    </h3>
                    <p className="text-brand-ink/70 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </BorderRotate>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
