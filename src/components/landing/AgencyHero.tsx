"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { ParticleBackground } from "@/components/chrome/ParticleBackground";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

/**
 * The agency's own landing hero — shown until a visitor picks an
 * industry. This is deliberately the ONE section of the app whose look
 * is NOT industry-themed (it uses a fixed indigo/violet agency palette),
 * since it represents Shapeshift Studio itself, not a client demo.
 */
export function AgencyHero() {
  const scrollToPicker = () => {
    document.getElementById("choose-business")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-surface">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.25),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(236,72,153,0.2),transparent_50%)]" />
      <ParticleBackground count={70} />

      <Container className="relative z-10 py-32 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-ink/10 bg-surface-muted/80 px-4 py-2 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
          <span className="text-xs font-semibold tracking-wide text-ink-muted">
            One Platform. Infinite Industries.
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="mx-auto max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-6xl lg:text-7xl"
        >
          We Design Websites
          <br />
          <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
            For Every Industry
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mx-auto mt-6 max-w-2xl text-lg text-ink-muted sm:text-xl"
        >
          Shapeshift Studio builds premium, conversion-focused websites for gyms, clinics,
          restaurants, law firms, and dozens more. See exactly what your industry could look
          like — live, right now, below.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            onClick={scrollToPicker}
            size="lg"
            className="bg-gradient-to-r from-indigo-500 to-fuchsia-500 shadow-[0_0_40px_-8px_rgba(129,90,238,0.6)]"
          >
            Explore Live Demos
            <ArrowDown className="h-4 w-4" />
          </Button>
          <Link href="/create" className="inline-flex items-center justify-center rounded-brand border border-ink/20 px-8 py-4 text-base font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface-muted">
            Create Your Website
          </Link>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3.5} className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3">
          <Link href="/carpenter-3d" className="text-sm font-bold text-brand-primary underline decoration-brand-primary/30 underline-offset-4 transition hover:decoration-brand-primary">
            View the new interactive 3D Carpenter concept →
          </Link>
          <Link href="/auth" className="text-sm font-bold text-ink-muted underline decoration-ink/20 underline-offset-4 transition hover:text-brand-primary">
            Login to manage your websites
          </Link>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-8 border-t border-ink/10 pt-10"
        >
          {[
            ["50+", "Industries Supported"],
            ["120+", "Sites Shipped"],
            ["4.9/5", "Client Rating"],
          ].map(([stat, label]) => (
            <div key={label}>
              <p className="text-2xl font-bold text-ink sm:text-3xl">{stat}</p>
              <p className="mt-1 text-xs text-ink-muted sm:text-sm">{label}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
