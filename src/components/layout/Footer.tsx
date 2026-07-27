"use client";

import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Container } from "@/components/ui/Layout";
import { useIndustry } from "@/context/IndustryContext";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const { industry, setIndustryId } = useIndustry();

  if (!industry) {
    return (
      <footer className="border-t border-white/10 bg-[#0a0a12] py-10 text-white/50">
        <Container className="flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} Shapeshift Studio. All rights reserved.</p>
          <p>Built with Next.js, Tailwind CSS &amp; Framer Motion.</p>
        </Container>
      </footer>
    );
  }

  return (
    <footer className="border-t border-white/10 bg-surface-muted/40 pt-16">
      <Container>
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient font-heading text-sm font-bold text-white">
                {industry.logoInitial}
              </div>
              <span className="font-heading text-lg font-bold text-ink">{industry.companyName}</span>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted">{industry.tagline}</p>
            <div className="mt-5 flex gap-3">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social media link"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-muted text-ink-muted transition-colors hover:bg-brand-primary hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 font-heading text-sm font-bold text-ink">Quick Links</p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-ink-muted hover:text-brand-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-heading text-sm font-bold text-ink">Services</p>
            <ul className="space-y-3">
              {industry.services.slice(0, 4).map((s) => (
                <li key={s.id} className="text-sm text-ink-muted">
                  {s.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-heading text-sm font-bold text-ink">Contact</p>
            <ul className="space-y-3 text-sm text-ink-muted">
              <li>{industry.contact.address}</li>
              <li>{industry.contact.phone}</li>
              <li>{industry.contact.email}</li>
              <li>{industry.contact.hours}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-ink-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {industry.companyName}. All rights reserved.
          </p>
          <button onClick={() => setIndustryId(null)} className="hover:text-brand-primary">
            Demo by Shapeshift Studio — try another industry →
          </button>
        </div>
      </Container>
    </footer>
  );
}
