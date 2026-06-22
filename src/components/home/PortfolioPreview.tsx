"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
  {
    title: "Fintech Dashboard UI",
    category: "Concept Project • Web Application",
    desc: "A clean, data-dense financial dashboard built with React and Tailwind CSS, featuring interactive Chart.js visualizations.",
    image: "/images/portfolio/portfolio_fintech_1782056560347.png"
  },
  {
    title: "AI CRM Automation",
    category: "Concept Project • Automation",
    desc: "An automated lead qualification workflow using n8n and OpenAI, demonstrating how incoming web leads can be routed instantly.",
    image: "/images/portfolio/portfolio_crm_1782056571747.png"
  },
  {
    title: "E-Commerce Experience",
    category: "Concept Project • E-Commerce",
    desc: "A high-conversion e-commerce storefront with GSAP scroll animations, optimized for mobile performance and seamless checkout flows.",
    image: "/images/portfolio/portfolio_ecommerce_1782056586657.png"
  },
  {
    title: "SaaS Landing Page",
    category: "Concept Project • Web Development",
    desc: "A premium marketing site for a B2B SaaS product, featuring clean minimalist layouts and interactive elements.",
    image: "/images/portfolio/portfolio_saas_1782056600666.png"
  }
];

export default function PortfolioPreview() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".portfolio-header", {
      y: 40,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: ".portfolio-header",
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    ScrollTrigger.batch(".portfolio-card", {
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

    // Magnetic card image effect
    const cards = document.querySelectorAll(".portfolio-card");
    cards.forEach((card) => {
      const imgContainer = card.querySelector(".portfolio-image-container");
      if (!imgContainer) return;

      const xTo = gsap.quickTo(imgContainer, "x", { duration: 0.5, ease: "power3" });
      const yTo = gsap.quickTo(imgContainer, "y", { duration: 0.5, ease: "power3" });

      const handleMouseMove = (e: Event) => {
        const mouseEvent = e as MouseEvent;
        const rect = card.getBoundingClientRect();
        const relX = mouseEvent.clientX - (rect.left + rect.width / 2);
        const relY = mouseEvent.clientY - (rect.top + rect.height / 2);
        xTo(relX * 0.08); 
        yTo(relY * 0.08);
      };

      const handleMouseLeave = () => {
        xTo(0);
        yTo(0);
      };

      card.addEventListener("mousemove", handleMouseMove);
      card.addEventListener("mouseleave", handleMouseLeave);
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-brand-base relative">
      <div className="mx-auto max-w-7xl px-6">
        
        <div className="portfolio-header flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
          <div className="max-w-2xl">
            <div className="inline-block mb-6 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-ink bg-brand-neutral border border-brand-ink/5">
              Selected Works
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tighter text-brand-ink mb-6 leading-[1.05]">
              <span className="font-light">Concept</span> <br className="hidden sm:block" />
              <span className="font-black italic">showcase.</span>
            </h2>
            <p className="text-lg text-brand-ink/70">
              A curated selection of technical and design capabilities. We build scalable, high-performance systems tailored to complex business needs.
            </p>
          </div>
          <Link 
            href="/portfolio" 
            className="group shrink-0 self-start md:self-auto inline-flex items-center justify-center rounded-full bg-brand-ink px-6 py-3 text-brand-base transition-all duration-300 hover:scale-105 active:scale-95 hover:bg-brand-primary"
          >
            View All Work
            <ArrowRight weight="bold" className="ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              className="portfolio-card opacity-0 translate-y-16 group relative flex flex-col cursor-pointer"
            >
              {/* Image Container with Layering & Depth */}
              <div className="portfolio-image-container relative mb-8 transform-gpu perspective-[1000px]">
                
                {/* Tilted background frame 1 */}
                <div className="absolute inset-0 bg-brand-neutral/80 rounded-[2rem] transform rotate-[-2deg] transition-transform duration-700 group-hover:rotate-[-4deg] group-hover:scale-[1.02]"></div>
                
                {/* Tilted background frame 2 */}
                <div className="absolute inset-0 bg-brand-ink/5 rounded-[2rem] transform rotate-[2deg] transition-transform duration-700 group-hover:rotate-[4deg] group-hover:scale-[1.02]"></div>

                <div className="relative bg-brand-base rounded-[2rem] p-4 aspect-[4/3] md:aspect-square lg:aspect-[4/3] overflow-hidden border border-brand-ink/5 shadow-premium transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-y-[-4px]">
                  <div className="w-full h-full relative rounded-xl overflow-hidden bg-brand-neutral/30">
                    <Image 
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-xl"></div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col px-2">
                <div className={`text-xs font-bold tracking-[0.15em] uppercase mb-4 ${idx === 1 ? 'text-brand-secondary' : 'text-brand-ink/40'}`}>
                  {project.category}
                </div>
                <h3 className="font-display text-3xl font-bold text-brand-ink mb-4 transition-colors group-hover:text-brand-primary tracking-tight">
                  {project.title}
                </h3>
                <p className="text-brand-ink/70 leading-relaxed text-lg">
                  {project.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
