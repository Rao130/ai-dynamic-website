"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { useIndustry } from "@/context/IndustryContext";

/**
 * Wraps the swappable portion of the site (everything below the header)
 * so that switching industries — or returning to the agency landing page
 * — plays a smooth cross-fade/slide instead of an abrupt content swap.
 * Keyed on industryId so AnimatePresence treats each industry as a
 * distinct "page" even though there's no real route change.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const { industryId } = useIndustry();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={industryId ?? "landing"}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/** Full-screen loading veil shown during the brief industry-switch transition. */
export function TransitionVeil({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-surface/80 backdrop-blur-md"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            className="h-10 w-10 rounded-full border-2 border-brand-primary border-t-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
