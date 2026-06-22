"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code,
  Robot,
  MagnifyingGlass,
  ShareNetwork,
  PenNib,
  VideoCamera,
  Palette,
  ArrowRight
} from "@phosphor-icons/react/dist/ssr";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const services = [
  {
    id: "web",
    title: "Web Development",
    description: "High-performance, conversion-focused websites built with modern stacks like React and Next.js. We don't use templates.",
    icon: Code,
    colSpan: "md:col-span-8",
    accent: "bg-brand-ink text-brand-base",
    iconColor: "text-brand-base/80",
    textColor: "text-brand-base/70"
  },
  {
    id: "ai",
    title: "AI Automation",
    description: "Scale your output without scaling headcount using custom n8n workflows and AI systems.",
    icon: Robot,
    colSpan: "md:col-span-4",
    accent: "bg-brand-secondary text-brand-base", // Sage
    iconColor: "text-brand-base/90",
    textColor: "text-brand-base/80"
  },
  {
    id: "seo",
    title: "SEO & Growth",
    description: "Technical, on-page, and AI-driven SEO strategies that capture high-intent search traffic.",
    icon: MagnifyingGlass,
    colSpan: "md:col-span-4",
    accent: "bg-brand-base border border-brand-ink/5",
    iconColor: "text-brand-ink",
    textColor: "text-brand-ink/70"
  },
  {
    id: "social",
    title: "Social Media",
    description: "Strategic content planning and brand growth across Instagram, LinkedIn, and more.",
    icon: ShareNetwork,
    colSpan: "md:col-span-4",
    accent: "bg-brand-neutral",
    iconColor: "text-brand-ink",
    textColor: "text-brand-ink/70"
  },
  {
    id: "design",
    title: "Graphic Design",
    description: "Premium social media posts, banners, and brand assets that command attention.",
    icon: PenNib,
    colSpan: "md:col-span-4",
    accent: "bg-brand-base border border-brand-ink/5",
    iconColor: "text-brand-ink",
    textColor: "text-brand-ink/70"
  },
  {
    id: "video",
    title: "Video Editing",
    description: "Engaging short-form content and promotional videos engineered for high retention.",
    icon: VideoCamera,
    colSpan: "md:col-span-6",
    accent: "bg-brand-primary text-brand-base", // Terracotta
    iconColor: "text-brand-base/70",
    textColor: "text-brand-base/80"
  },
  {
    id: "thumbnail",
    title: "Poster & Thumbnail Design",
    description: "Click-triggering YouTube thumbnails and high-impact posters designed to capture attention.",
    icon: Palette,
    colSpan: "md:col-span-6",
    accent: "bg-brand-neutral text-brand-ink", // Neutral
    iconColor: "text-brand-ink",
    textColor: "text-brand-ink/70"
  }
];

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Header reveal
    gsap.from(".services-header", {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".services-header",
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

    // Cards staggered reveal using batch
    ScrollTrigger.batch(".service-card", {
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

    // Infinitely floating live color blobs
    gsap.to(".blob-1", {
      x: 120,
      y: 80,
      duration: 12,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".blob-2", {
      x: -100,
      y: -80,
      duration: 15,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".blob-3", {
      x: 80,
      y: -100,
      duration: 18,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-brand-base relative overflow-hidden">
      {/* Live Traveling Color Shades */}
      <div className="absolute top-[10%] left-[10%] w-[350px] h-[350px] rounded-full blur-[90px] pointer-events-none blob-1 z-0" style={{ backgroundColor: 'rgba(194, 86, 45, 0.20)' }} />
      <div className="absolute bottom-[10%] right-[10%] w-[300px] h-[300px] rounded-full blur-[80px] pointer-events-none blob-2 z-0" style={{ backgroundColor: 'rgba(91, 107, 79, 0.25)' }} />
      <div className="absolute top-[40%] left-[45%] w-[250px] h-[250px] rounded-full blur-[70px] pointer-events-none blob-3 z-0" style={{ backgroundColor: 'rgba(212, 162, 76, 0.20)' }} />

      <div className="mx-auto max-w-7xl px-6 relative z-10">

        {/* Centered Section Header */}
        <div className="services-header flex flex-col items-center text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-block mb-6 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-ink bg-transparent border border-brand-ink/10">
            Service Capabilities
          </div>
          <h2 className="font-display text-5xl md:text-7xl tracking-tighter text-brand-ink leading-[1.05] mb-6">
            <span className="font-light">Engineering</span> <br/>
            <span className="font-black italic">capabilities.</span>
          </h2>
          <p className="text-lg md:text-xl text-brand-ink/70 leading-relaxed max-w-2xl">
            We combine cutting-edge technology, creative design, and AI automation to deliver end-to-end growth solutions for modern businesses.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-min">
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              className={`service-card group block relative overflow-hidden rounded-[2rem] p-8 md:p-10 opacity-0 translate-y-12 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-2 hover:shadow-xl hover:shadow-brand-ink/5 ${service.colSpan} ${service.accent}`}
            >
              <div className="flex flex-col h-full min-h-[220px] justify-between">
                <div className="flex justify-between items-start mb-12">
                  <div className={`p-4 rounded-2xl bg-brand-base/10 backdrop-blur-sm ${service.accent.includes('bg-brand-base') ? 'bg-brand-neutral/50' : ''}`}>
                    <service.icon weight="duotone" size={32} className={service.iconColor} />
                  </div>
                  <ArrowRight
                    weight="bold"
                    size={24}
                    className={`opacity-0 -translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 ${service.accent.includes('text-brand-base') ? 'text-brand-base' : 'text-brand-ink'}`}
                  />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold mb-3 tracking-tight">
                    {service.title}
                  </h3>
                  <p className={`${service.textColor} text-sm md:text-base leading-relaxed max-w-md`}>
                    {service.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}