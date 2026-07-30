"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { Container } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { TypingText } from "@/components/chrome/TypingText";
import { themedImage } from "@/lib/utils";
import type { IndustryContent } from "@/data/types";
import { useIndustry } from "@/context/IndustryContext";
import { isSafeCanvaUrl } from "@/lib/security";

export function Hero({ industry }: { industry: IndustryContent }) {
  const { customAssets } = useIndustry();
  const [before, highlight, after] = splitOnHighlight(industry.heroTitle, industry.heroHighlight);

  return (
    <section className="relative overflow-hidden pt-40 pb-24 lg:pt-48 lg:pb-32">
      <div className="absolute inset-0 bg-brand-radial" />
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand-primary/20 blur-[120px]" />

      <Container className="relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center rounded-full border border-brand-primary/30 bg-brand-primary/10 px-4 py-1.5"
          >
            <span className="font-body text-xs font-bold uppercase tracking-widest text-brand-primary">
              {industry.tagline}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            {before}
            <span className="bg-brand-gradient bg-clip-text text-transparent">{highlight}</span>
            {after}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted"
          >
            {industry.heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button
              size="lg"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              {industry.heroCtaPrimary}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Play className="h-4 w-4" />
              {industry.heroCtaSecondary}
            </Button>
            {customAssets?.canvaUrl && isSafeCanvaUrl(customAssets.canvaUrl) && (
              <a
                href={customAssets.canvaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-brand border border-brand-primary/40 px-5 py-3 text-sm font-semibold text-ink transition hover:bg-brand-primary/10"
              >
                View Canva Design
              </a>
            )}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 min-h-[1.5em] font-body text-sm text-ink-muted"
          >
            <TypingText text={`"${industry.aboutBody.split(".")[0]}."`} />
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
            <Image
              src={customAssets?.heroImage ?? themedImage(industry.heroImageQuery, 900, 1100)}
              alt={industry.companyName}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="cinematic-image object-cover transition-transform duration-1000"
              unoptimized={Boolean(customAssets?.heroImage)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-white/10 bg-surface/90 p-5 shadow-glass backdrop-blur-xl sm:block">
            <p className="font-heading text-2xl font-bold text-brand-primary">
              {industry.stats[0]?.value}
              {industry.stats[0]?.suffix}
            </p>
            <p className="text-xs text-ink-muted">{industry.stats[0]?.label}</p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function splitOnHighlight(title: string, highlight: string): [string, string, string] {
  const idx = title.indexOf(highlight);
  if (idx === -1) return [title, "", ""];
  return [title.slice(0, idx), highlight, title.slice(idx + highlight.length)];
}
