"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Container, Section, SectionHeading, GlassCard } from "@/components/ui/Layout";
import type { IndustryContent } from "@/data/types";

export function Blog({ industry }: { industry: IndustryContent }) {
  return (
    <Section>
      <Container>
        <SectionHeading eyebrow="Blog" title="Latest Insights" subtitle="News, tips, and updates from our team." />

        <div className="grid gap-6 lg:grid-cols-3">
          {industry.blog.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <GlassCard className="group h-full cursor-pointer border-transparent bg-surface p-7 shadow-sm hover:shadow-glow-primary">
                <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-bold text-brand-primary">
                  {post.category}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-ink">
                  {post.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{post.excerpt}</p>
                <div className="mt-6 flex items-center justify-between text-xs text-ink-muted">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readMinutes} min read
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-brand-primary">
                  Read more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
