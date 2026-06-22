"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { AnimatedLayerButton } from "@/components/ui/AnimatedLayerButton";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STATS = [
  { val: "07", label: "Service Pillars", highlight: false },
  { val: "Next.js", label: "Core Framework", highlight: false },
  { val: "100%", label: "Custom Code", highlight: false },
  { val: "n8n", label: "Automation Stack", highlight: true },
  { val: "95+", label: "PageSpeed Score", highlight: false },
  { val: "24/7", label: "AI Agents", highlight: true },
  { val: "10x", label: "Team Leverage", highlight: false },
  { val: "SEO-First", label: "Site Architecture", highlight: false },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const magneticBtnRef = useRef<HTMLAnchorElement>(null);

  useGSAP(() => {
    // 1. Initial Load Animation
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Split text for intro animation
    const headingSplit = new SplitType(".hero-heading", { types: "words,chars" });

    tl.from(headingSplit.words, {
      y: 100,
      opacity: 0,
      stagger: 0.04,
      duration: 1.2,
      delay: 0.1,
    })
    .from(".hero-sub", {
      y: 20,
      opacity: 0,
      duration: 0.8,
    }, "-=0.8")
    .from(".hero-btn-group", {
      y: 20,
      opacity: 0,
      duration: 0.6,
    }, "-=0.6")
    .from(".hero-stats", {
      opacity: 0,
      y: 10,
      duration: 1,
    }, "-=0.4");

    // 2. Scroll-Scrubbed Color Wipe
    const scrubbedSplit = new SplitType(".hero-highlight", { types: "chars" });

    gsap.fromTo(scrubbedSplit.chars,
      { color: "var(--color-brand-ink)" },
      {
        color: "var(--color-brand-primary)",
        stagger: 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-heading",
          start: "top 30%",
          end: "bottom top",
          scrub: 1,
        }
      }
    );

    const scrubbedSplitSecondary = new SplitType(".hero-highlight-secondary", { types: "chars" });

    gsap.fromTo(scrubbedSplitSecondary.chars,
      { color: "var(--color-brand-ink)" },
      {
        color: "var(--color-brand-secondary)",
        stagger: 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-heading",
          start: "top 30%",
          end: "bottom top",
          scrub: 1,
        }
      }
    );

    // 3. Magnetic Hover Effect with GSAP quickTo (Premium Elasticity)
    const btn = magneticBtnRef.current;
    if (btn) {
      // Use elastic easing for a premium, heavy spring feel
      const xTo = gsap.quickTo(btn, "x", { duration: 0.8, ease: "elastic.out(1, 0.3)" });
      const yTo = gsap.quickTo(btn, "y", { duration: 0.8, ease: "elastic.out(1, 0.3)" });

      const handleMouseMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        // Magnetic pull strength (small pull, high elasticity)
        xTo(relX * 0.4);
        yTo(relY * 0.4);
      };

      const handleMouseLeave = () => {
        xTo(0);
        yTo(0);
      };

      btn.addEventListener("mousemove", handleMouseMove);
      btn.addEventListener("mouseleave", handleMouseLeave);

      // 4. Infinite Marquee setup
      const marqueeInner = document.querySelectorAll(".marquee-inner");
      if (marqueeInner.length) {
        gsap.to(marqueeInner, {
          xPercent: -100,
          ease: "none",
          duration: 55, // Slow, confident speed (adjusted for more items)
          repeat: -1,
        });
      }

      // Live traveling background color shades (Hero)
      gsap.to(".hero-blob-1", {
        x: 180,
        y: 120,
        duration: 16,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-blob-2", {
        x: -150,
        y: -100,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-blob-3", {
        x: 100,
        y: -130,
        duration: 18,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      return () => {
        btn.removeEventListener("mousemove", handleMouseMove);
        btn.removeEventListener("mouseleave", handleMouseLeave);
        headingSplit.revert();
        scrubbedSplit.revert();
        scrubbedSplitSecondary.revert();
      };
    }
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90dvh] w-full flex flex-col justify-center items-center pt-28 lg:pt-36 pb-0 overflow-hidden text-center bg-brand-base"
    >
      {/* Live Traveling Background Color Shades (Spread out and highly blurred) */}
      <div className="absolute top-[-10%] left-[-5%] w-[650px] h-[650px] rounded-full blur-[140px] pointer-events-none z-0 hero-blob-1 transform-gpu" style={{ backgroundColor: 'rgba(194, 86, 45, 0.16)' }}></div>
      <div className="absolute bottom-[20%] right-[5%] w-[550px] h-[550px] rounded-full blur-[120px] pointer-events-none z-0 hero-blob-2 transform-gpu" style={{ backgroundColor: 'rgba(91, 107, 79, 0.20)' }}></div>
      <div className="absolute top-[15%] left-[35%] w-[500px] h-[500px] rounded-full blur-[110px] pointer-events-none z-0 hero-blob-3 transform-gpu" style={{ backgroundColor: 'rgba(212, 162, 76, 0.16)' }}></div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 w-full flex flex-col items-center">
        <div className="max-w-4xl flex flex-col items-center">

          {/* Eyebrow Microcopy - Glass Chip */}
          <div className="hero-btn-group inline-flex items-center gap-2 mb-10 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-brand-ink glass shadow-xl shadow-brand-ink/5 transform-gpu -rotate-1 hover:rotate-0 transition-transform duration-500 cursor-default">
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
            Premium Digital Growth Agency
          </div>

          {/* Headline */}
          <h1 className="hero-heading font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-brand-ink leading-[1.05] mb-8 mx-auto [text-wrap:balance]">
            Scale your operations with <span className="hero-highlight italic pr-2">intelligent</span> <span className="hero-highlight-secondary italic">architecture</span>.
          </h1>

          {/* Subheadline */}
          <p className="hero-sub max-w-2xl text-lg md:text-xl text-brand-ink/70 leading-relaxed mb-12 mx-auto">
            We architect high-performance web platforms and automate complex workflows. No bloated teams or cookie-cutter templates—just structural systems designed to scale your revenue.
          </p>

          {/* CTAs */}
          <div className="hero-btn-group flex flex-col sm:flex-row gap-6 justify-center items-center w-full sm:w-auto relative z-20">
            {/* Magnetic Button wrapper */}
            <div className="p-4 -m-4" style={{ perspective: "400px" }}>
              <AnimatedLayerButton 
                href="/contact" 
                ref={magneticBtnRef}
                variant="white"
                className="w-[200px] h-[55px] text-lg font-bold"
              >
                Start a Project
                <ArrowRight weight="bold" className="ml-2 inline-block transition-transform group-hover:translate-x-1" />
              </AnimatedLayerButton>
            </div>

            <Link
              href="/services"
              className="text-brand-ink/80 font-medium hover:text-brand-secondary transition-colors px-6 py-4"
            >
              Explore Capabilities
            </Link>
          </div>
        </div>
      </div>

      {/* Marquee Stats Strip (Premium Detail) */}
      <div className="hero-stats w-full mt-24 border-y border-brand-ink/5 overflow-hidden py-8 bg-brand-base relative z-10 group">
        {/* Soft edge fades */}
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-brand-base to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-brand-base to-transparent z-10 pointer-events-none"></div>

        {/* Hover pauses the animation using CSS state tied to group-hover */}
        <div className="flex w-max group-hover:[&>div]:[animation-play-state:paused]">
          {[1, 2, 3].map((set) => (
            <div key={set} className="marquee-inner flex justify-around items-center shrink-0 pr-16 md:pr-32 gap-16 md:gap-32">
              {STATS.map((stat, i) => (
                <div key={`${set}-${i}`} className="flex flex-col items-center justify-center min-w-[200px]">
                  <div className={`text-3xl font-display font-bold ${stat.highlight ? 'text-brand-secondary' : 'text-brand-ink'} mb-1`}>
                    {stat.val}
                  </div>
                  <div className="text-sm font-medium text-brand-ink/50 uppercase tracking-wider whitespace-nowrap">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}