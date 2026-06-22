import { Metadata } from "next";
import TeamList from "@/components/team/TeamList";

export const metadata: Metadata = {
  title: "Team | TalentTribe",
  description: "Meet the minds behind TalentTribe — Yug, Vansh, and Het. We code, automate, edit, and grow brands with self-aware execution.",
};

export default function TeamPage() {
  return (
    <div className="pt-32 pb-24 bg-brand-base min-h-screen">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Eyebrow & Headline */}
        <header className="mb-20 max-w-4xl">
          <div className="inline-block mb-6 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-ink bg-brand-base border border-brand-ink/10 shadow-sm">
            WHO'S BEHIND THIS
          </div>
          <h1 className="font-display text-5xl md:text-8xl tracking-tighter text-brand-ink leading-[0.95] mb-8">
            <span className="font-light">The minds</span> <br/>
            <span className="text-transparent" style={{ WebkitTextStroke: "2.5px var(--brand-ink)" }}>behind the tribe.</span>
          </h1>
          <p className="text-xl text-brand-ink/70 leading-relaxed max-w-2xl">
            We are not a bloated agency of account managers and middlemen. We are three practitioners who code, automate, edit, and scale brands with radical transparency and self-aware execution.
          </p>
        </header>

        {/* Interactive Team Accordion Panels */}
        <TeamList />
        
      </div>
    </div>
  );
}
