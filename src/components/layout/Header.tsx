"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/chrome/ThemeToggle";
import { useIndustry } from "@/context/IndustryContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

/**
 * The header is the clearest demonstration of "the whole site changes":
 * logo initials, company name, and CTA copy are all pulled straight from
 * the active industry's JSON. When no industry is active, it falls back
 * to the agency's own branding.
 */
export function Header() {
  const { industry, setIndustryId } = useIndustry();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || industry
          ? "border-b border-white/10 bg-surface/80 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <Container className="flex h-20 items-center justify-between">
        <button
          onClick={() => setIndustryId(null)}
          className="flex items-center gap-3"
          aria-label="Back to Shapeshift Studio home"
        >
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl font-heading text-sm font-bold text-white",
              industry ? "bg-brand-gradient" : "bg-gradient-to-br from-indigo-500 to-fuchsia-500"
            )}
          >
            {industry ? industry.logoInitial : "SS"}
          </div>
          <span
            className={cn(
              "font-heading text-lg font-bold",
              "text-ink"
            )}
          >
            {industry ? industry.companyName : "Shapeshift Studio"}
          </span>
        </button>

        {industry && (
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-muted transition-colors hover:text-brand-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <div className="hidden items-center gap-3 lg:flex">
          {industry && (
            <button
              onClick={() => setIndustryId(null)}
              className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-brand-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Switch Industry
            </button>
          )}
          <ThemeToggle />
          <Link
            href="/customize"
            className="rounded-full border border-ink/10 bg-surface-muted/80 px-3 py-2 text-xs font-bold text-ink transition-colors hover:border-brand-primary hover:text-brand-primary"
          >
            Customize
          </Link>
          <Link
            href="/auth"
            className="rounded-full bg-brand-primary px-3 py-2 text-xs font-bold text-white transition hover:brightness-110"
          >
            Login
          </Link>
          {industry && (
            <Button size="sm" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              {industry.heroCtaPrimary}
            </Button>
          )}
        </div>

        <button
          className="text-ink lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {mobileOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="border-t border-white/10 bg-surface lg:hidden"
        >
          <Container className="flex flex-col gap-4 py-6">
            {industry &&
              NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-ink"
                >
                  {link.label}
                </a>
              ))}
            <div className="flex items-center gap-3 pt-2">
              <ThemeToggle />
              <Link href="/customize" onClick={() => setMobileOpen(false)} className="text-xs font-bold text-ink">
                Customize
              </Link>
              <Link href="/auth" onClick={() => setMobileOpen(false)} className="text-xs font-bold text-brand-primary">
                Login
              </Link>
              {industry && (
                <button
                  onClick={() => {
                    setIndustryId(null);
                    setMobileOpen(false);
                  }}
                  className="flex items-center gap-1.5 text-xs font-semibold text-ink-muted"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Switch Industry
                </button>
              )}
            </div>
          </Container>
        </motion.div>
      )}
    </motion.header>
  );
}
