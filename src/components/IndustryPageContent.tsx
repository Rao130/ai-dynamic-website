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
  return (
    <>
      <Hero industry={industry} />
      <About industry={industry} />
      <Services industry={industry} />
      <Gallery industry={industry} />
      <Testimonials industry={industry} />
      <Pricing industry={industry} />
      <Team industry={industry} />
      <Blog industry={industry} />
      <FAQ industry={industry} />
      <CTA industry={industry} />
      <Contact industry={industry} />
    </>
  );
}
