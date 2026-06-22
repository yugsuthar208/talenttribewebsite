import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

const footerLinks = {
  services: [
    { name: "Web Development", href: "/services#web" },
    { name: "AI Automation", href: "/services#ai" },
    { name: "SEO & Growth", href: "/services#seo" },
    { name: "Social Media Strategy", href: "/services#social" },
    { name: "Graphic Design", href: "/services#design" },
    { name: "Video Editing", href: "/services#video" },
    { name: "Poster & Thumbnail Design", href: "/services#thumbnail" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ],
  social: [
    { name: "Twitter / X", href: "#" },
    { name: "LinkedIn", href: "#" },
    { name: "Instagram", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-brand-dark pb-8 pt-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary text-brand-base font-display font-bold text-xl transition-transform group-hover:scale-105">
                T
              </div>
              <span className="font-display text-2xl font-semibold tracking-tight text-brand-base">
                TalentTribe
              </span>
            </Link>
            <p className="max-w-md text-brand-base/70 leading-relaxed mb-8">
              We help businesses grow online through high-performance websites, AI automation, SEO, and digital growth strategies.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-medium text-brand-primary hover:text-brand-base transition-colors"
            >
              Let&apos;s talk <ArrowUpRight weight="bold" />
            </Link>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="mb-6 font-display font-semibold text-brand-base">Services</h3>
            <ul className="flex flex-col gap-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-base/60 hover:text-brand-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 font-display font-semibold text-brand-base">Company</h3>
            <ul className="flex flex-col gap-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-base/60 hover:text-brand-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 font-display font-semibold text-brand-base">Social</h3>
            <ul className="flex flex-col gap-4">
              {footerLinks.social.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-base/60 hover:text-brand-primary transition-colors inline-flex items-center gap-1"
                  >
                    {link.name}
                    <ArrowUpRight size={12} weight="bold" className="opacity-50" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 flex flex-col items-center justify-between border-t border-brand-base/10 pt-8 sm:flex-row gap-4">
          <p className="text-sm text-brand-base/50">
            &copy; {new Date().getFullYear()} TalentTribe. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-brand-base/50 hover:text-brand-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm text-brand-base/50 hover:text-brand-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
