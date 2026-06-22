"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { AnimatedLayerButton } from "@/components/ui/AnimatedLayerButton";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ContactCta() {
  const containerRef = useRef<HTMLDivElement>(null);
  const magneticBtnRef = useRef<HTMLAnchorElement>(null);

  useGSAP(() => {
    gsap.from(".cta-content > *", {
      y: 40,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });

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

      return () => {
        btn.removeEventListener("mousemove", handleMouseMove);
        btn.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-brand-base px-6">
      <div className="mx-auto max-w-7xl">
        <div className="bg-brand-primary rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden flex flex-col items-center">
          
          {/* Abstract background shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-base/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-ink/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

          <div className="cta-content relative z-10 max-w-3xl">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-brand-base mb-6 leading-tight">
              Ready to automate your growth?
            </h2>
            <p className="text-xl text-brand-base/80 leading-relaxed mb-10 max-w-2xl mx-auto">
              Stop wasting time on manual tasks and outdated tech. Let&apos;s build a system that scales your business effortlessly.
            </p>
            
            <div className="p-4 -m-4" style={{ perspective: "400px" }}>
              <AnimatedLayerButton 
                href="/contact" 
                ref={magneticBtnRef}
                variant="white"
                className="w-[220px] h-[55px] text-lg font-bold"
              >
                Start Your Project
                <ArrowRight weight="bold" className="ml-2 inline-block transition-transform group-hover:translate-x-1" />
              </AnimatedLayerButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
