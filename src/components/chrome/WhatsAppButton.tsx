"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useIndustry } from "@/context/IndustryContext";

/**
 * Floating WhatsApp CTA. Only renders once an industry is active (the
 * agency landing page has no single business phone number to attach it
 * to). Deep-links to wa.me with a pre-filled, industry-aware message.
 */
export function WhatsAppButton() {
  const { industry } = useIndustry();
  if (!industry) return null;

  const message = encodeURIComponent(
    `Hi ${industry.companyName}, I'd like to get in touch!`
  );
  const href = `https://wa.me/${industry.contact.whatsappNumber}?text=${message}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer nofollow"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-xl shadow-[#25D366]/30"
    >
      <MessageCircle className="h-6 w-6 text-white" fill="white" />
    </motion.a>
  );
}
