"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlowCard } from "@/components/ui/GlowCard";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const techCategories = [
  {
    name: "Frontend & Web",
    tools: ["React", "Next.js", "Astro", "Tailwind CSS", "GSAP", "Framer Motion", "Three.js", "TypeScript", "Vite", "Shadcn UI"]
  },
  {
    name: "Backend & Database",
    tools: ["Node.js", "Firebase", "Supabase", "GraphQL", "PostgreSQL", "MongoDB", "Redis", "Prisma", "Docker", "REST APIs"]
  },
  {
    name: "AI & Automation",
    tools: ["n8n", "OpenAI", "Claude AI", "Make.com", "Zapier", "LangChain", "LlamaIndex", "Vector DBs", "Vercel AI SDK", "Custom AI Chatbots"]
  },
  {
    name: "Design & Content",
    tools: ["Figma", "Framer", "Photoshop", "Illustrator", "Premiere Pro", "After Effects", "Midjourney", "Spline", "Blender", "Webflow"]
  }
];

export default function TechStackSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".stack-header", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      scrollTrigger: {
        trigger: ".stack-header",
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    ScrollTrigger.batch(".tech-category", {
      onEnter: (batch) => gsap.to(batch, {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true
      }),
      start: "top 85%"
    });

    // Subtle float animation for the badges
    gsap.to(".tech-badge", {
      y: -3,
      duration: 2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      stagger: {
        amount: 1.5,
        from: "random"
      }
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-brand-base relative">
      <div className="mx-auto max-w-7xl px-6">
        
        <div className="stack-header text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-block mb-6 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-ink bg-brand-base border border-brand-ink/10 shadow-sm">
            Our Arsenal
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter text-brand-ink mb-6 uppercase leading-[0.95]">
            <span className="text-transparent" style={{ WebkitTextStroke: '2px var(--color-brand-ink)' }}>Modern tools</span> <br className="hidden sm:block" />
            <span>for scale.</span>
          </h2>
          <p className="text-lg text-brand-ink/70 mt-8">
            We leverage industry-leading technology to build fast, scalable, and automated systems for your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techCategories.map((category, idx) => (
            <GlowCard 
              key={category.name} 
              customSize={true}
              glowColor="rainbow"
              className="tech-category opacity-0 translate-y-12 bg-brand-base rounded-3xl p-8 border border-brand-ink/5 shadow-xl shadow-brand-ink/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl"
              data-cursor-color={idx === 2 ? "secondary" : "primary"}
            >
              <div className="text-brand-secondary font-display text-5xl font-black tracking-tighter mb-4 opacity-50">
                0{idx + 1}
              </div>
              <h3 className="font-display text-xl font-bold text-brand-ink mb-6">
                {category.name}
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {category.tools.map((tool) => (
                  <span 
                    key={tool} 
                    className="tech-badge inline-block px-3 py-1.5 bg-brand-neutral text-brand-ink/80 text-sm font-medium rounded-lg border border-brand-ink/5"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </GlowCard>
          ))}
        </div>

      </div>
    </section>
  );
}
