"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface Service {
  id: string;
  num: string;
  category: string;
  title: string;
  desc: string;
  features: string[];
  image: string;
  accent: string;
}

interface ServicesListProps {
  services: Service[];
}

export default function ServicesList({ services }: ServicesListProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Function to calculate and draw the curved snaking path
  const updatePath = () => {
    const container = containerRef.current;
    if (!container) return;

    const trackPath = container.querySelector(".services-svg-track") as SVGPathElement | null;
    const activePath = container.querySelector(".services-svg-active") as SVGPathElement | null;
    const dots = container.querySelectorAll(".service-dot");

    if (!trackPath || !activePath || dots.length === 0) return;

    const containerRect = container.getBoundingClientRect();
    const containerWidth = containerRect.width;
    const containerHeight = containerRect.height;

    // Calculate exact pixel center coordinates for each dot relative to the container
    const coords = Array.from(dots).map((dot) => {
      const rect = dot.getBoundingClientRect();
      return {
        x: rect.left - containerRect.left + rect.width / 2,
        y: rect.top - containerRect.top + rect.height / 2,
      };
    });

    // Start path at top center
    let d = `M ${containerWidth / 2} 0`;

    // S-curve to first dot
    d += ` C ${containerWidth / 2} ${coords[0].y * 0.5}, ${coords[0].x} ${coords[0].y * 0.5}, ${coords[0].x} ${coords[0].y}`;

    // Wavy curve connecting subsequent dots
    for (let i = 1; i < coords.length; i++) {
      const prev = coords[i - 1];
      const curr = coords[i];
      const midY = (prev.y + curr.y) / 2;

      // Control points pull horizontally to create natural organic waves entering/exiting vertically
      d += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
    }

    // Final S-curve to bottom center
    const last = coords[coords.length - 1];
    d += ` C ${last.x} ${(last.y + containerHeight) / 2}, ${containerWidth / 2} ${(last.y + containerHeight) / 2}, ${containerWidth / 2} ${containerHeight}`;

    trackPath.setAttribute("d", d);
    activePath.setAttribute("d", d);

    // Initial setup for the stroke dasharray
    const len = activePath.getTotalLength() || 1000;
    activePath.style.strokeDasharray = `${len}`;
  };

  useGSAP(() => {
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Generate initial path coordinates
      setTimeout(updatePath, 50); // Small delay to ensure layout is painted

      // Bind window resize event
      window.addEventListener("resize", updatePath);

      const activePath = containerRef.current?.querySelector(".services-svg-active") as SVGPathElement | null;

      if (activePath) {
        // Animate the active line drawing downward matching the scroll
        gsap.fromTo(
          activePath,
          { strokeDashoffset: 1000 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 45%",
              end: "bottom 55%",
              scrub: true,
              onUpdate: (self) => {
                const len = activePath.getTotalLength() || 1000;
                activePath.style.strokeDasharray = `${len}`;
                activePath.style.strokeDashoffset = `${len * (1 - self.progress)}`;
              },
            },
          }
        );
      }

      // Animate each dot and category tag as it is reached by the scroll line
      const sections = gsap.utils.toArray(".service-section") as HTMLElement[];
      sections.forEach((section) => {
        const dot = section.querySelector(".service-dot");
        const innerDot = section.querySelector(".service-inner-dot");
        const categoryTag = section.querySelector(".service-category-tag");
        const serviceId = section.getAttribute("data-service-id");
        const activeColor = serviceId === "ai" ? "var(--brand-secondary)" : "var(--brand-primary)";

        gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 45%",
            toggleActions: "play reverse play reverse",
          },
        })
          .to(dot, {
            borderColor: activeColor,
            scale: 1.3,
            duration: 0.35,
            ease: "back.out(1.7)",
          })
          .to(
            innerDot,
            {
              backgroundColor: activeColor,
              scale: 1,
              duration: 0.25,
            },
            "<"
          )
          .to(
            categoryTag,
            {
              color: activeColor,
              duration: 0.25,
            },
            "<"
          );
      });
    });

    // Infinitely floating services page background blobs (6 distributed blobs)
    gsap.to(".services-blob-1", {
      x: 100,
      y: 80,
      duration: 14,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".services-blob-2", {
      x: -80,
      y: 100,
      duration: 16,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".services-blob-3", {
      x: 110,
      y: -80,
      duration: 18,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".services-blob-4", {
      x: -100,
      y: -90,
      duration: 15,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".services-blob-5", {
      x: 90,
      y: 110,
      duration: 17,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".services-blob-6", {
      x: -110,
      y: -70,
      duration: 19,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    return () => {
      window.removeEventListener("resize", updatePath);
    };
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="services-list-container relative space-y-32 md:space-y-48 z-10">
      {/* Live Traveling Background Color Shades (6 Distributed Blobs across full height) */}
      {/* 1. Top Left - Terracotta */}
      <div className="absolute top-[-250px] left-[-100px] w-[550px] h-[550px] rounded-full blur-[130px] pointer-events-none z-0 services-blob-1 transform-gpu" style={{ backgroundColor: 'rgba(194, 86, 45, 0.15)' }} />

      {/* 2. Upper Right - Golden Yellow */}
      <div className="absolute top-[15%] right-[-100px] w-[480px] h-[480px] rounded-full blur-[110px] pointer-events-none z-0 services-blob-2 transform-gpu" style={{ backgroundColor: 'rgba(212, 162, 76, 0.15)' }} />

      {/* 3. Middle Left - Sage Green */}
      <div className="absolute top-[32%] left-[-80px] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none z-0 services-blob-3 transform-gpu" style={{ backgroundColor: 'rgba(91, 107, 79, 0.18)' }} />

      {/* 4. Middle Right - Terracotta */}
      <div className="absolute top-[50%] right-[-100px] w-[520px] h-[520px] rounded-full blur-[120px] pointer-events-none z-0 services-blob-4 transform-gpu" style={{ backgroundColor: 'rgba(194, 86, 45, 0.15)' }} />

      {/* 5. Lower Left - Golden Yellow */}
      <div className="absolute top-[68%] left-[-100px] w-[450px] h-[450px] rounded-full blur-[110px] pointer-events-none z-0 services-blob-5 transform-gpu" style={{ backgroundColor: 'rgba(212, 162, 76, 0.15)' }} />

      {/* 6. Bottom Right - Sage Green */}
      <div className="absolute bottom-[-100px] right-[-80px] w-[550px] h-[550px] rounded-full blur-[130px] pointer-events-none z-0 services-blob-6 transform-gpu" style={{ backgroundColor: 'rgba(91, 107, 79, 0.18)' }} />

      {/* Curved SVG Tree Connection (Desktop Only) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none hidden md:block overflow-visible z-10"
        style={{ minHeight: "100%" }}
      >
        {/* Background Track Line (Static Wavy Vine) */}
        <path
          className="services-svg-track"
          fill="none"
          stroke="var(--brand-ink)"
          strokeWidth="1.5"
          strokeOpacity="0.05"
        />
        {/* Animated Active Line (Drawing Wavy Vine) */}
        <path
          className="services-svg-active"
          fill="none"
          stroke="var(--brand-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {services.map((service, index) => {
        const isEven = index % 2 === 1;

        return (
          <section
            key={service.id}
            id={service.id}
            data-service-id={service.id}
            className="service-section grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10"
          >
            {/* Text Content */}
            <div className={`order-2 ${isEven ? "md:order-2 md:pl-8 lg:pl-16" : "md:order-1 md:pr-8 lg:pr-16"} relative`}>

              {/* Dot Node Centered on Column Border (Desktop Only) */}
              <div className={`absolute top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center z-20 w-4 h-4 ${
                isEven ? "left-0 -translate-x-1/2" : "right-0 translate-x-1/2"
              }`}>
                {/* Node (Outer Ring) */}
                <div className="service-dot w-4 h-4 rounded-full bg-brand-base border-2 border-brand-ink/15 flex items-center justify-center transition-all duration-300 shadow-sm">
                  {/* Node (Inner Circle) */}
                  <div className="service-inner-dot w-1.5 h-1.5 rounded-full bg-transparent scale-0 transition-all duration-300" />
                </div>
              </div>

              <div className="service-category-tag font-bold tracking-[0.15em] uppercase mb-4 text-xs text-brand-ink/40 transition-colors duration-300">
                {service.num} / {service.category}
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-brand-ink mb-6">
                {service.title}
              </h2>
              <p className="text-lg text-brand-ink/70 mb-8 leading-relaxed">
                {service.desc}
              </p>
              <ul className="space-y-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-4 text-brand-ink/80 font-medium">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-ink/5 text-brand-ink">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Image Graphic */}
            <div
              className={`order-1 ${isEven ? "md:order-1 md:pr-8 lg:pr-16" : "md:order-2 md:pl-8 lg:pl-16"} ${service.accent} rounded-[2rem] aspect-[4/3] md:aspect-square lg:aspect-[4/3] p-6 lg:p-10 flex items-center justify-center relative overflow-hidden group border border-brand-ink/5 cursor-pointer`}
              data-cursor-label="Explore"
            >
               <div className="w-full h-full relative rounded-xl overflow-hidden shadow-sm transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03] group-hover:shadow-2xl">
                 <Image
                   src={service.image}
                   alt={service.title}
                   fill
                   className="object-cover"
                   sizes="(max-width: 768px) 100vw, 50vw"
                 />
                 <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-xl"></div>
               </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}