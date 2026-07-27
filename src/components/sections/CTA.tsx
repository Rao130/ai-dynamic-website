"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import type { IndustryContent } from "@/data/types";

export function CTA({ industry }: { industry: IndustryContent }) {
  return (
    <Section>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] bg-brand-gradient px-8 py-16 text-center sm:px-16"
        >
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-black/10 blur-3xl" />
          <h2 className="relative font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {industry.ctaTitle}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/85">{industry.ctaSubtitle}</p>
          <div className="relative mt-8">
            <Button
              size="lg"
              className="!bg-white !text-brand-primary shadow-xl hover:!brightness-95"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              {industry.heroCtaPrimary}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
