"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { themedImage } from "@/lib/utils";
import type { IndustryContent } from "@/data/types";
import { useIndustry } from "@/context/IndustryContext";

export function Gallery({ industry }: { industry: IndustryContent }) {
  const { customAssets } = useIndustry();
  return (
    <Section id="gallery">
      <Container>
        <SectionHeading eyebrow="Gallery" title="A Closer Look" subtitle="Take a look inside." />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
          {industry.gallery.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (idx % 6) * 0.06 }}
              className={idx === 0 ? "col-span-2 row-span-2 sm:col-span-2" : ""}
            >
              <div className="group relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src={customAssets?.galleryImages?.[idx] ?? themedImage(item.query, 700, 700)}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  unoptimized={Boolean(customAssets?.galleryImages?.[idx])}
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/0 to-black/0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-sm font-semibold text-white">{item.caption}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
