"use client";

import { motion } from "framer-motion";
import { Website3DEnvironment } from "@/components/chrome/Website3DEnvironment";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Team } from "@/components/sections/Team";
import { Blog } from "@/components/sections/Blog";
import { CTA } from "@/components/sections/CTA";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import type { IndustryContent } from "@/data/types";

/**
 * The full "industry website" — every section, in order, reading purely
 * from the passed-in IndustryContent. This is the piece that "becomes a
 * completely different website": swap the `industry` prop and every
 * child re-renders with new copy, imagery, and theme.
 */
export function IndustryPageContent({ industry }: { industry: IndustryContent }) {
  const sections = [
    <Hero key="hero" industry={industry} />, <About key="about" industry={industry} />, <Services key="services" industry={industry} />,
    <Gallery key="gallery" industry={industry} />, <Testimonials key="testimonials" industry={industry} />, <Pricing key="pricing" industry={industry} />,
    <Team key="team" industry={industry} />, <Blog key="blog" industry={industry} />, <FAQ key="faq" industry={industry} />,
    <CTA key="cta" industry={industry} />, <Contact key="contact" industry={industry} />,
  ];

  return (
    <>
      <Website3DEnvironment />
      <div className="relative z-10">
        {sections.map((section, index) => (
          <motion.div
            key={section.key}
            initial={{ opacity: 0, y: 30, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, delay: index === 0 ? 0 : 0.04, ease: [0.22, 1, 0.36, 1] }}
          >
            {section}
          </motion.div>
        ))}
      </div>
    </>
  );
}
