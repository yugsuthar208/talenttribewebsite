"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { XCircle, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { GlowCard } from "@/components/ui/GlowCard";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const problems = [
  { title: "Invisible Digital Footprint", desc: "Your competitors are winning clicks because your online presence is fragmented or nonexistent." },
  { title: "Bloated, Slow Websites", desc: "Visitors bounce before your site loads because it's bogged down by cheap templates and heavy plugins." },
  { title: "Manual, Repetitive Workflows", desc: "Your team wastes hours copying data between tools instead of doing high-value strategic work." },
  { title: "Unpredictable Lead Gen", desc: "You rely on referrals instead of a scalable, measurable system that brings in qualified prospects." }
];

const solutions = [
  { title: "Omnichannel Brand Authority", desc: "We establish a cohesive, premium brand presence across all digital touchpoints." },
  { title: "High-Performance Architecture", desc: "We code custom Next.js platforms optimized for speed, accessibility, and conversion." },
  { title: "Intelligent AI Automation", desc: "We implement n8n pipelines that connect your CRM, emails, and chatbots to run on autopilot." },
  { title: "Scalable Growth Systems", desc: "We build data-driven funnels and SEO architectures that consistently capture high-intent traffic." }
];

export default function WhyChooseUs() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none none",
      }
    });

    tl.from(".section-heading", {
      y: 30,
      opacity: 0,
      duration: 0.8,
    })
    .from(".problem-item", {
      x: -30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: "power2.out",
    }, "-=0.4")
    .from(".solution-item", {
      x: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: "power2.out",
    }, "<");
    
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-brand-neutral overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        
        <div className="section-heading text-center max-w-4xl mx-auto mb-20">
          <div className="inline-block mb-6 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-ink bg-brand-base border border-brand-ink/5 shadow-sm">
            The Status Quo
          </div>
          <h2 className="font-display text-4xl md:text-6xl tracking-tighter text-brand-ink mb-6 leading-[1.1]">
            <span className="font-light">Stop losing customers to</span><br/>
            <span className="font-black">outdated systems.</span>
          </h2>
          <p className="text-lg text-brand-ink/70 max-w-2xl mx-auto">
            We don&apos;t just build websites; we build growth engines. Most agencies offer aesthetics. We architect operational scale.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-stretch relative">
          
          {/* Subtle connecting line desktop only */}
          <div className="hidden lg:block absolute left-1/2 top-10 bottom-10 w-px bg-brand-ink/5 -translate-x-1/2"></div>

          {/* Problems Column */}
          <GlowCard
            glowColor="rainbow"
            customSize={true}
            className="why-card rounded-[2rem] p-8 md:p-12 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl"
            style={{
              "--radius": "32",
              "--backdrop": "var(--brand-base)",
              "--backup-border": "rgba(239, 68, 68, 0.1)"
            } as React.CSSProperties}
          >
            <h3 className="font-display text-2xl font-bold mb-10 text-brand-ink flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500">
                <XCircle size={24} weight="fill" />
              </span>
              The Problem
            </h3>
            
            <ul className="space-y-8">
              {problems.map((problem, i) => (
                <li key={i} className="problem-item flex items-start gap-5">
                  <XCircle size={24} className="text-red-400 mt-1 shrink-0" weight="bold" />
                  <div>
                    <h4 className="text-brand-ink font-semibold mb-1">{problem.title}</h4>
                    <p className="text-brand-ink/70 text-sm leading-relaxed">{problem.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </GlowCard>

          {/* Solutions Column */}
          <GlowCard
            glowColor="rainbow"
            customSize={true}
            className="why-card rounded-[2rem] p-8 md:p-12 shadow-2xl shadow-brand-primary/10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-brand-primary/20"
            data-cursor-color="secondary"
            style={{
              "--radius": "32",
              "--backdrop": "var(--brand-dark)",
              "--backup-border": "rgba(255, 255, 255, 0.08)",
              "--bg-spot-opacity": "0.15",
              "--border-spot-opacity": "0.45"
            } as React.CSSProperties}
          >
            <h3 className="font-display text-2xl font-bold mb-10 text-brand-base flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-secondary text-brand-base">
                <CheckCircle size={24} weight="fill" />
              </span>
              The TalentTribe Solution
            </h3>
            
            <ul className="space-y-8">
              {solutions.map((solution, i) => (
                <li key={i} className="solution-item flex items-start gap-5">
                  <CheckCircle size={24} className="text-brand-secondary mt-1 shrink-0" weight="fill" />
                  <div>
                    <h4 className="text-brand-base/90 font-semibold mb-1">{solution.title}</h4>
                    <p className="text-brand-base/60 text-sm leading-relaxed">{solution.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </GlowCard>

        </div>
      </div>
    </section>
  );
}
