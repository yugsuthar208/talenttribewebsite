"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react/dist/ssr";
import clsx from "clsx";
import { AnimatedLayerButton } from "@/components/ui/AnimatedLayerButton";

const navLinks = [
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Team", href: "/team" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-[100] w-full glass"
    >
      <div className="mx-auto max-w-7xl px-6">
        <nav className="flex items-center justify-between py-4">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 z-10 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-ink text-brand-base font-display font-bold transition-transform group-hover:scale-105">
              T
            </div>
            <span className="font-display text-xl font-semibold tracking-tight text-brand-ink">
              TalentTribe
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={clsx(
                  "text-sm font-medium transition-colors hover:text-brand-primary",
                  pathname === link.href
                    ? "text-brand-primary"
                    : "text-brand-ink/70"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex">
            <AnimatedLayerButton
              href="/contact"
              variant="white"
              className="w-[160px] h-[45px]"
            >
              Start a Project
            </AnimatedLayerButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden z-[101] text-brand-ink relative"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X weight="bold" size={24} /> : <List weight="bold" size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={clsx(
          "fixed inset-0 z-[100] bg-brand-base transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden flex flex-col justify-center items-center gap-8",
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            className={clsx(
              "font-display text-3xl font-medium tracking-tight transition-transform duration-300 text-brand-ink",
              mobileMenuOpen ? "translate-y-0" : "translate-y-8"
            )}
          >
            {link.name}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={() => setMobileMenuOpen(false)}
          className={clsx(
            "btn-primary mt-4 bg-brand-ink text-brand-base transition-transform duration-500 delay-100 hover:bg-brand-primary",
            mobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          Start a Project
        </Link>
      </div>
    </header>
  );
}
