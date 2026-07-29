"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, Box, Hammer, Ruler, Sparkles } from "lucide-react";
import { CarpenterScene } from "@/components/carpenter/CarpenterScene";

const services = [
  ["Bespoke Furniture", "Tables, shelving, and heirloom pieces designed around your space.", Box],
  ["Built-In Joinery", "Seamless storage and cabinetry with an architectural finish.", Ruler],
  ["Restoration", "Patient repair and revival for the pieces that already have a story.", Hammer],
];

export default function Carpenter3DPage() {
  const { scrollYProgress } = useScroll();
  const titleY = useTransform(scrollYProgress, [0, 0.35], [0, -70]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#120c08] text-amber-50">
      <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 lg:px-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-amber-100/80 transition hover:text-white"><ArrowLeft className="h-4 w-4" /> Shapeshift</Link>
        <span className="rounded-full border border-amber-200/20 bg-amber-100/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-100/70">3D concept demo</span>
      </nav>

      <section className="relative flex min-h-screen items-center px-6 pt-20 lg:px-12">
        <div className="absolute inset-0 carpenter-noise opacity-40" />
        <motion.div style={{ y: titleY }} className="relative z-10 max-w-2xl">
          <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-amber-300"><Sparkles className="h-4 w-4" /> Carpenter / 3D experience</p>
          <h1 className="font-heading text-5xl font-bold leading-[0.95] sm:text-7xl lg:text-8xl">Crafted in <span className="text-amber-400">three dimensions.</span></h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-amber-100/65">A tactile digital workshop for furniture, joinery, and restoration. Move over the model to explore it, then click to bring the workshop to life.</p>
          <a href="#craft" className="mt-9 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 font-bold text-[#231209] transition hover:bg-amber-300">Explore the craft <ArrowRight className="h-4 w-4" /></a>
        </motion.div>
        <div className="absolute inset-y-0 right-0 w-full lg:w-[57%]"><CarpenterScene /></div>
      </section>

      <section id="craft" className="relative bg-[#f5ead9] px-6 py-28 text-[#231209] lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-700">The workshop</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6"><h2 className="max-w-2xl font-heading text-4xl font-bold sm:text-6xl">Digital motion, built with the same attention as the work.</h2><p className="max-w-sm text-[#6e5141]">This is a lightweight, responsive 3D direction—no heavy video, no static stock animation.</p></div>
          <div className="mt-16 grid gap-5 md:grid-cols-3">{services.map(([title, copy, Icon], index) => { const ServiceIcon = Icon as typeof Box; return <motion.article key={title as string} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12, duration: 0.55 }} whileHover={{ y: -10, rotateX: 3, rotateY: index === 1 ? 0 : index === 0 ? -3 : 3 }} className="rounded-[1.5rem] border border-amber-950/10 bg-white/60 p-7 shadow-lg [transform-style:preserve-3d]"><ServiceIcon className="h-7 w-7 text-amber-700" /><h3 className="mt-12 font-heading text-2xl font-bold">{title as string}</h3><p className="mt-3 leading-relaxed text-[#6e5141]">{copy as string}</p></motion.article>; })}</div>
        </div>
      </section>
    </main>
  );
}
