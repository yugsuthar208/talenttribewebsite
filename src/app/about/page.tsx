"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Infinitely floating about page background blobs
    gsap.to(".about-blob-1", {
      x: 150,
      y: 100,
      duration: 16,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".about-blob-2", {
      x: -120,
      y: -100,
      duration: 20,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".about-blob-3", {
      x: 100,
      y: -150,
      duration: 18,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="pt-32 pb-24 bg-brand-base relative overflow-hidden">
      {/* Live Traveling Background Color Shades */}
      <div className="absolute top-[10%] left-[-100px] w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none z-0 about-blob-1 transform-gpu" style={{ backgroundColor: 'rgba(194, 86, 45, 0.15)' }} />
      <div className="absolute bottom-[20%] right-[-100px] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none z-0 about-blob-2 transform-gpu" style={{ backgroundColor: 'rgba(91, 107, 79, 0.18)' }} />
      <div className="absolute top-[50%] left-[20%] w-[450px] h-[450px] rounded-full blur-[110px] pointer-events-none z-0 about-blob-3 transform-gpu" style={{ backgroundColor: 'rgba(212, 162, 76, 0.15)' }} />

      <div className="mx-auto max-w-7xl px-6 relative z-10">

        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <div className="inline-block mb-6 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-ink bg-brand-base border border-brand-ink/10 shadow-sm">
            About TalentTribe
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter text-brand-ink mb-8 leading-[1.05]">
            <span className="font-light">Engineering the</span> <br className="hidden sm:block"/>
            <span className="font-black italic">future of growth.</span>
          </h1>
          <p className="text-xl text-brand-ink/70 leading-relaxed max-w-2xl mx-auto">
            TalentTribe is a premium AI-powered digital growth agency. We build websites, AI automations, SEO systems, and design assets that help modern businesses scale effortlessly.
          </p>
        </div>

        {/* Pull Quote Statement (Replacing the Empty Box) */}
        <div className="w-full py-20 md:py-32 mb-24 border-y border-brand-ink/5 text-center">
          <h2 className="font-display text-4xl md:text-5xl lg:text-7xl tracking-tighter text-brand-ink max-w-5xl mx-auto leading-[1.05]">
            <span className="font-light">We don't sell templates.</span><br/>
            <span className="font-black italic text-brand-primary">We architect scale.</span>
          </h2>
        </div>

        {/* Mission & Vision Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 mb-32">
          <div>
            <div className="text-xs font-bold tracking-[0.15em] uppercase text-brand-ink/40 mb-4">
              01
            </div>
            <h2 className="font-display text-4xl font-bold text-brand-ink mb-6 tracking-tight">
              Our Mission
            </h2>
            <p className="text-lg text-brand-ink/70 leading-relaxed">
              Help businesses save time, increase revenue, and build a stronger online presence through modern technology and AI-powered systems. We believe that world-class digital infrastructure shouldn&apos;t be restricted to massive corporations.
            </p>
          </div>
          <div>
            <div className="text-xs font-bold tracking-[0.15em] uppercase text-brand-ink/40 mb-4">
              02
            </div>
            <h2 className="font-display text-4xl font-bold text-brand-ink mb-6 tracking-tight">
              Our Vision
            </h2>
            <p className="text-lg text-brand-ink/70 leading-relaxed">
              Become a one-stop digital growth partner for startups, local businesses, creators, and companies that need websites, automation, branding, and marketing without hiring a large internal team.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-brand-ink rounded-[3rem] p-12 md:p-20 text-brand-base shadow-2xl shadow-brand-ink/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="max-w-3xl mb-16 relative z-10">
            <h2 className="font-display text-5xl font-black tracking-tighter mb-6">What we stand for.</h2>
            <p className="text-brand-base/70 text-lg">We are not a cheap freelancer, not a template seller, and not a generic agency. We are your dedicated technology partner.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {[
              {
                title: "Modern",
                desc: "We utilize the latest web frameworks like Next.js and Tailwind to ensure blazing fast performance."
              },
              {
                title: "Innovative",
                desc: "We maintain an AI-first mindset, always looking for ways to automate workflows and save you hours of manual labor."
              },
              {
                title: "Reliable",
                desc: "We are business-focused. Our ultimate metric for success is the measurable growth and efficiency we bring to your company."
              }
            ].map((value) => (
              <div key={value.title}>
                <h3 className="font-display text-2xl font-semibold mb-4 text-brand-primary">{value.title}</h3>
                <p className="text-brand-base/60 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}