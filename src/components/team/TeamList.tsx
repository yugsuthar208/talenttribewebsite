"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlowCard } from "@/components/ui/GlowCard";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface TeamMember {
  name: string;
  tagline: string;
  oneLiner: string;
  previewTags: string[];
  fullTags: { name: string; category: "tech" | "creative" }[];
  avatarInitial: string;
  avatarBg: string;
  avatarPattern: string; // custom path markup for SVG background
  accentType: "terminal" | "waveform" | "publishing";
}

const team: TeamMember[] = [
  {
    name: "Yug",
    tagline: "If it involves a keyboard, a server, or an algorithm, it's probably his problem now.",
    oneLiner: "Builds and automates everything that needs to actually work.",
    previewTags: ["Full-Stack Development", "AI Automation"],
    fullTags: [
      { name: "Full-Stack Development", category: "tech" },
      { name: "AI Automation", category: "tech" },
      { name: "Workflow Systems", category: "tech" },
      { name: "SEO", category: "creative" }
    ],
    avatarInitial: "Y",
    avatarBg: "bg-brand-ink text-brand-base",
    avatarPattern: `
      <g opacity="0.15">
        <line x1="0" y1="20" x2="80" y2="20" stroke="white" stroke-width="1"/>
        <line x1="0" y1="40" x2="80" y2="40" stroke="white" stroke-width="1"/>
        <line x1="0" y1="60" x2="80" y2="60" stroke="white" stroke-width="1"/>
        <line x1="20" y1="0" x2="20" y2="80" stroke="white" stroke-width="1"/>
        <line x1="40" y1="0" x2="40" y2="80" stroke="white" stroke-width="1"/>
        <line x1="60" y1="0" x2="60" y2="80" stroke="white" stroke-width="1"/>
      </g>
      <circle cx="40" cy="40" r="18" fill="none" stroke="var(--brand-primary)" stroke-width="1.5" stroke-dasharray="4 4"/>
    `,
    accentType: "terminal"
  },
  {
    name: "Vansh",
    tagline: "Edits your footage by day, breaks (and fixes) code by night.",
    oneLiner: "Turns raw footage into something people actually finish watching — and writes code when the team's short-handed.",
    previewTags: ["Video Editing", "Motion Graphics"],
    fullTags: [
      { name: "Video Editing", category: "creative" },
      { name: "Motion Graphics", category: "creative" },
      { name: "Coding", category: "tech" },
      { name: "Problem-Solving", category: "tech" }
    ],
    avatarInitial: "V",
    avatarBg: "bg-brand-primary text-brand-base",
    avatarPattern: `
      <g opacity="0.2">
        <path d="M 10 70 L 40 10 L 70 70 Z" fill="none" stroke="white" stroke-width="1.5"/>
        <circle cx="40" cy="10" r="4" fill="white"/>
        <circle cx="10" cy="70" r="4" fill="white"/>
        <circle cx="70" cy="70" r="4" fill="white"/>
      </g>
    `,
    accentType: "waveform"
  },
  {
    name: "Het",
    tagline: "Makes the edit look good, then makes sure the internet actually sees it.",
    oneLiner: "Handles the edit and the algorithm — content that looks great and a strategy that gets it seen.",
    previewTags: ["Video Editing", "Social Media Strategy"],
    fullTags: [
      { name: "Video Editing", category: "creative" },
      { name: "Social Media Strategy", category: "creative" },
      { name: "Content Planning", category: "creative" },
      { name: "Audience Growth", category: "creative" }
    ],
    avatarInitial: "H",
    avatarBg: "bg-brand-secondary text-brand-base",
    avatarPattern: `
      <g opacity="0.15">
        <circle cx="40" cy="40" r="30" fill="none" stroke="white" stroke-width="1"/>
        <circle cx="40" cy="40" r="20" fill="none" stroke="white" stroke-width="1"/>
        <circle cx="40" cy="40" r="10" fill="none" stroke="white" stroke-width="1"/>
      </g>
      <line x1="40" y1="0" x2="40" y2="80" stroke="white" stroke-width="1" stroke-dasharray="2 2" opacity="0.3"/>
      <line x1="0" y1="40" x2="80" y2="40" stroke="white" stroke-width="1" stroke-dasharray="2 2" opacity="0.3"/>
    `,
    accentType: "publishing"
  }
];

export default function TeamList() {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    // Force ScrollTrigger to refresh before calculating
    ScrollTrigger.refresh();

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top 15%",
        end: "+=300%", // 3 viewport heights of scroll duration
        pin: true,
        scrub: 1, // Smooth scrubbing
      }
    });

    // We have 3 panels. Panel 0 is initially visible.
    // Transition 0 -> 1
    tl.to(panelsRef.current[0], { autoAlpha: 0, y: -80, duration: 1, ease: "power2.inOut" }, "+=0.5")
      .fromTo(panelsRef.current[1], { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.inOut" }, "<")

      // Transition 1 -> 2
      .to(panelsRef.current[1], { autoAlpha: 0, y: -80, duration: 1, ease: "power2.inOut" }, "+=1")
      .fromTo(panelsRef.current[2], { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.inOut" }, "<")

      // Add a small buffer at the end so the last panel stays on screen briefly before unpinning
      .to({}, { duration: 0.5 });

    // Infinitely floating team page background blobs (distributed)
    gsap.to(".team-blob-1", {
      x: 100,
      y: 80,
      duration: 14,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".team-blob-2", {
      x: -120,
      y: -90,
      duration: 16,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".team-blob-3", {
      x: -80,
      y: 100,
      duration: 18,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".team-blob-4", {
      x: 110,
      y: -80,
      duration: 20,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    return () => {
      tl.kill();
    };
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="w-full relative z-10 mt-10">
      {/* Live Traveling Background Color Shades (Distributed Zig-Zag) */}
      {/* 1. Top Left - Terracotta */}
      <div className="absolute top-[-300px] left-[-100px] w-[550px] h-[550px] rounded-full blur-[130px] pointer-events-none z-0 team-blob-1 transform-gpu" style={{ backgroundColor: 'rgba(194, 86, 45, 0.15)' }} />

      {/* 2. Upper Middle Right - Golden Yellow */}
      <div className="absolute top-[15%] right-[-100px] w-[480px] h-[480px] rounded-full blur-[110px] pointer-events-none z-0 team-blob-3 transform-gpu" style={{ backgroundColor: 'rgba(212, 162, 76, 0.15)' }} />

      {/* 3. Lower Middle Left - Sage Green */}
      <div className="absolute top-[45%] left-[-80px] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none z-0 team-blob-4 transform-gpu" style={{ backgroundColor: 'rgba(91, 107, 79, 0.18)' }} />

      {/* 4. Bottom Right - Terracotta / Orange */}
      <div className="absolute bottom-[-150px] right-[-100px] w-[550px] h-[550px] rounded-full blur-[130px] pointer-events-none z-0 team-blob-2 transform-gpu" style={{ backgroundColor: 'rgba(194, 86, 45, 0.15)' }} />

      {/* Pinned Container */}
      <div
        ref={triggerRef}
        className="relative w-full h-[85vh] flex items-center justify-center overflow-hidden border-t border-brand-ink/10 z-10"
      >
        {team.map((member, index) => {
          return (
            <div
              key={member.name}
              ref={(el) => {
                panelsRef.current[index] = el;
              }}
              // Make all absolute, but set opacity and visibility for the first one to be visible initially.
              // autoAlpha handles opacity + visibility
              className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none"
              style={{
                opacity: index === 0 ? 1 : 0,
                visibility: index === 0 ? "inherit" : "hidden",
                pointerEvents: index === 0 ? "auto" : "none"
              }}
            >
              <GlowCard
                glowColor="rainbow"
                customSize={true}
                className="w-full glass-card rounded-[2rem] px-8 md:px-16 py-12 md:py-20 shadow-2xl scale-[1.01] pointer-events-auto max-w-6xl mx-auto"
                style={{
                  "--radius": "32",
                  "--backdrop": "rgba(253, 251, 247, 0.8)",
                  "--backup-border": "rgba(239, 234, 226, 0.8)"
                } as React.CSSProperties}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">

                  {/* Left side: Avatar + Identity */}
                  <div className="md:col-span-5 flex items-center gap-6 md:gap-8 border-b md:border-b-0 md:border-r border-brand-ink/10 pb-10 md:pb-0 md:pr-10">
                    {/* Abstract Initial-Geometric Avatar */}
                    <div className={`relative h-24 w-24 shrink-0 rounded-full flex items-center justify-center overflow-hidden border border-brand-ink/5 shadow-inner ${member.avatarBg}`}>
                      <svg
                        className="absolute inset-0 h-full w-full"
                        viewBox="0 0 80 80"
                        dangerouslySetInnerHTML={{ __html: member.avatarPattern }}
                      />
                      <span className="relative font-display text-4xl font-extrabold tracking-tighter z-10">
                        {member.avatarInitial}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display text-4xl lg:text-6xl tracking-tight text-brand-ink mb-3">
                        <span className="font-black italic text-brand-primary">{member.name}</span>
                      </h2>
                      <p className="text-sm md:text-base text-brand-ink/70 font-medium leading-relaxed">
                        {member.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Right side: Detailed Information */}
                  <div className="md:col-span-7 flex flex-col justify-center h-full">
                    <p className="text-2xl md:text-3xl text-brand-ink/90 leading-snug font-medium mb-10 tracking-tight">
                      "{member.oneLiner}"
                    </p>

                    <div className="flex flex-col gap-8">
                      {/* Full Skill Stack */}
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-brand-ink/40 mb-4 flex items-center gap-2">
                          <span className="w-4 h-[1px] bg-brand-ink/30"></span> Core Expertise
                        </h3>
                        <div className="flex flex-wrap gap-2.5">
                          {member.fullTags.map((tag) => {
                            const isTech = tag.category === "tech";
                            const themeClass = isTech
                              ? "bg-brand-secondary/10 text-brand-secondary border-brand-secondary/20"
                              : "bg-brand-primary/10 text-brand-primary border-brand-primary/20";

                            return (
                              <span
                                key={tag.name}
                                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider border ${themeClass}`}
                              >
                                {tag.name}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {/* Per-Person Dynamic Micro-Animations */}
                      <div className="h-12 flex items-center mt-2">
                        {member.accentType === "terminal" && (
                          <div className="font-mono text-xs md:text-sm text-brand-secondary bg-brand-ink/5 py-2.5 px-5 rounded-lg flex items-center gap-3 border border-brand-ink/5 w-fit">
                            <span className="opacity-60">yug@talenttribe:~$</span>
                            <span className="text-brand-primary">node build.js</span>
                            <span className="h-4 w-2 bg-brand-primary animate-[pulse_1s_infinite]" />
                          </div>
                        )}

                        {member.accentType === "waveform" && (
                          <div className="flex flex-col gap-2">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-brand-ink/40">Now Rendering</div>
                            <div className="flex items-end gap-1.5 h-6">
                              {[16, 8, 24, 12, 18, 6, 20, 10, 14, 22, 8, 16].map((h, i) => (
                                <div
                                  key={i}
                                  className="w-[3px] rounded-full bg-brand-primary"
                                  style={{
                                    height: `${h}px`,
                                    animation: `pulse ${0.6 + i * 0.1}s ease-in-out infinite alternate`
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        )}

                        {member.accentType === "publishing" && (
                          <div className="flex items-center gap-3 bg-brand-secondary/5 border border-brand-secondary/15 py-2 px-5 rounded-full w-fit">
                            <span className="relative flex h-2.5 w-2.5">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-secondary opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-secondary"></span>
                            </span>
                            <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-secondary">
                              Live Content Publishing Pipeline
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              </GlowCard>
            </div>
          );
        })}
      </div>
    </div>
  );
}