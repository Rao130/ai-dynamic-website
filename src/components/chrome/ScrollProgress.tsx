"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** A subtle reading-progress indicator that makes long demo pages feel connected. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 26, restDelta: 0.001 });

  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-brand-gradient" style={{ scaleX }} />;
}
