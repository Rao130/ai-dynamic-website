"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Search, Sparkles, Clock, LayoutGrid } from "lucide-react";
import * as Icons from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { useAllIndustries, useIndustry } from "@/context/IndustryContext";
import { COMING_SOON_INDUSTRIES, SHOWCASE_DEMOS } from "@/data/industries/registry";
import { cn } from "@/lib/utils";

function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as unknown as Record<string, Icons.LucideIcon>)[name] ?? Icons.Building2;
  return <IconComponent className={className} />;
}

/**
 * The "Choose Your Business" section. This is the control surface for
 * the entire demo: picking a card here calls setIndustryId, which
 * IndustryContext propagates to every component on the page instantly.
 */
export function IndustryPicker() {
  const industries = useAllIndustries();
  const { industryId, setIndustryId, favorites, toggleFavorite, recents } = useIndustry();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | "All" | "Favorites" | "Recent">(
    "All"
  );

  const categories = useMemo(
    () => ["All", "Favorites", "Recent", ...Array.from(new Set(industries.map((i) => i.category)))],
    [industries]
  );

  const filtered = useMemo(() => {
    let list = industries;
    if (activeCategory === "Favorites") list = list.filter((i) => favorites.includes(i.id));
    else if (activeCategory === "Recent") list = list.filter((i) => recents.includes(i.id));
    else if (activeCategory !== "All") list = list.filter((i) => i.category === activeCategory);

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (i) =>
          i.companyName.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q) ||
          i.id.toLowerCase().includes(q)
      );
    }
    return list;
  }, [industries, activeCategory, query, favorites, recents]);

  const comingSoonFiltered = useMemo(() => {
    if (activeCategory === "Favorites" || activeCategory === "Recent") return [];
    if (!query.trim() && activeCategory === "All") return COMING_SOON_INDUSTRIES;
    const q = query.toLowerCase();
    return COMING_SOON_INDUSTRIES.filter(
      (i) =>
        (activeCategory === "All" || i.category === activeCategory) &&
        (!q || i.label.toLowerCase().includes(q))
    );
  }, [query, activeCategory]);

  const showcaseFiltered = useMemo(() => {
    if (activeCategory === "Favorites" || activeCategory === "Recent") return [];
    const q = query.toLowerCase();
    return SHOWCASE_DEMOS.filter(
      (demo) =>
        (activeCategory === "All" || demo.category === activeCategory) &&
        (!q || demo.label.toLowerCase().includes(q) || demo.description.toLowerCase().includes(q))
    );
  }, [query, activeCategory]);

  return (
    <Section id="choose-business" className="bg-[#0a0a12] text-white">
      <Container>
        <SectionHeading
          eyebrow="Live Demo"
          title={
            <span className="text-white">
              Choose Your{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
                Business
              </span>
            </span>
          }
          subtitle="Pick any industry below — the entire site transforms instantly. Colors, copy, layout, everything."
        />

        {/* Search */}
        <div className="mx-auto mb-8 max-w-md">
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-md focus-within:border-indigo-400/50">
            <Search className="h-4 w-4 text-white/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search industries..."
              className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              aria-label="Search industries"
            />
          </div>
        </div>

        {/* Category chips */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                activeCategory === cat
                  ? "bg-white text-[#0a0a12]"
                  : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
              )}
            >
              {cat === "Favorites" && <Heart className="h-3 w-3" />}
              {cat === "Recent" && <Clock className="h-3 w-3" />}
              {cat === "All" && <LayoutGrid className="h-3 w-3" />}
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((industry, idx) => {
            const isActive = industryId === industry.id;
            const isFavorite = favorites.includes(industry.id);
            return (
              <motion.div
                key={industry.id}
                role="button"
                tabIndex={0}
                onClick={() => setIndustryId(industry.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setIndustryId(industry.id);
                  }
                }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (idx % 8) * 0.04, duration: 0.4 }}
                className={cn(
                  "group relative cursor-pointer overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300",
                  "hover:-translate-y-1 hover:shadow-xl",
                  isActive
                    ? "border-indigo-400 bg-indigo-500/10"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20"
                )}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(industry.id);
                  }}
                  aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                  className="absolute right-3 top-3 z-10 rounded-full p-1.5 text-white/30 hover:text-pink-400"
                >
                  <Heart className={cn("h-3.5 w-3.5", isFavorite && "fill-pink-400 text-pink-400")} />
                </button>

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30">
                  <span className="font-heading text-sm font-bold text-white">
                    {industry.logoInitial}
                  </span>
                </div>
                <p className="font-heading text-sm font-bold text-white">{industry.companyName}</p>
                <p className="mt-1 text-xs text-white/40">{industry.category}</p>

                {isActive && (
                  <span className="absolute bottom-3 right-3 flex items-center gap-1 text-[10px] font-bold text-indigo-300">
                    <Sparkles className="h-3 w-3" /> Active
                  </span>
                )}
              </motion.div>
            );
          })}

          {showcaseFiltered.map((demo) => (
            <Link
              key={demo.id}
              href={demo.href}
              className="group relative overflow-hidden rounded-2xl border border-amber-300/40 bg-[linear-gradient(145deg,#2c160b,#100907)] p-5 text-left shadow-[0_12px_30px_rgba(120,53,15,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-amber-200 hover:shadow-[0_18px_42px_rgba(245,158,11,0.3)]"
            >
              <span className="absolute right-3 top-3 rounded-full bg-amber-300/15 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-amber-200">Live 3D</span>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-amber-200/20 bg-amber-300/10 font-heading text-sm font-bold text-amber-100 transition-transform duration-500 group-hover:rotate-[360deg]">
                {demo.logoInitial}
              </div>
              <p className="font-heading text-sm font-bold text-amber-50">{demo.label}</p>
              <p className="mt-1 text-xs text-amber-100/50">{demo.description}</p>
              <span className="mt-4 inline-block text-[10px] font-bold uppercase tracking-wide text-amber-300">Open experience →</span>
            </Link>
          ))}

          {comingSoonFiltered.map((industry) => (
            <div
              key={industry.id}
              className="relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.015] p-5 text-left opacity-50"
              title="Coming soon"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/5">
                <CategoryIcon name="Sparkles" className="h-4 w-4 text-white/30" />
              </div>
              <p className="font-heading text-sm font-bold text-white/60">{industry.label}</p>
              <p className="mt-1 text-xs text-white/30">{industry.category}</p>
              <span className="absolute bottom-3 right-3 text-[10px] font-bold uppercase tracking-wide text-white/30">
                Soon
              </span>
            </div>
          ))}
        </div>

        {filtered.length === 0 && showcaseFiltered.length === 0 && comingSoonFiltered.length === 0 && (
          <p className="py-16 text-center text-white/40">No industries match your search.</p>
        )}
      </Container>
    </Section>
  );
}
