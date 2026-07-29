"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";
import { useIndustry } from "@/context/IndustryContext";

/**
 * A full-page, pointer-safe 3D environment. It stays mounted behind every
 * section, giving a selected demo a coherent 3D identity instead of a hero-only effect.
 */
export function Website3DEnvironment() {
  const { customization, industry } = useIndustry();
  const reduceMotion = useReducedMotion();
  const { threeD, threeDStyle } = customization;
  if (threeD === "off") return null;
  const heavy = threeD === "heavy" || threeD === "immersive";
  const immersive = threeD === "immersive";
  const scene = getIndustryScene(industry?.id ?? "", industry?.category ?? "");
  const infinite = { repeat: Infinity, ease: "linear" as const };

  return (
    <div className={`website-3d-environment website-3d-${threeD} website-3d-${threeDStyle}`} aria-hidden>
      {immersive && <><div className="environment-tunnel" /><div className="environment-light-trail trail-one" /><div className="environment-light-trail trail-two" /><div className="environment-light-trail trail-three" /></>}
      <motion.div className="environment-glow glow-a" animate={reduceMotion ? {} : { x: [-30, 45, -30], y: [-20, 28, -20], scale: [1, 1.25, 1] }} transition={{ duration: heavy ? 11 : 18, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="environment-glow glow-b" animate={reduceMotion ? {} : { x: [35, -42, 35], y: [25, -30, 25], scale: [1.15, .9, 1.15] }} transition={{ duration: heavy ? 14 : 22, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="environment-world" animate={reduceMotion ? {} : { rotateZ: 360 }} transition={{ duration: heavy ? 20 : 42, ...infinite }}>
        <div className="environment-ring ring-a" /><div className="environment-ring ring-b" /><div className="environment-ring ring-c" />
        <motion.div className="environment-prism prism-main" animate={reduceMotion ? {} : { rotateX: 360, rotateY: 360 }} transition={{ duration: heavy ? 13 : 25, ...infinite }}><i /><i /><i /><i /></motion.div>
        {heavy && <>
          <motion.div className="environment-prism prism-small small-a" animate={reduceMotion ? {} : { rotateY: -360, y: [-25, 25, -25] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}><i /><i /><i /><i /></motion.div>
          <motion.div className="environment-prism prism-small small-b" animate={reduceMotion ? {} : { rotateX: 360, y: [22, -22, 22] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}><i /><i /><i /><i /></motion.div>
        </>}
      </motion.div>
      {threeDStyle === "auto" && <motion.div className={`industry-3d-scene scene-${scene}`} animate={reduceMotion ? {} : { rotateY: [0, 360], rotateX: [0, 10, 0] }} transition={{ duration: heavy ? 13 : 24, repeat: Infinity, ease: "easeInOut" }}>
        <span className="scene-part part-one" /><span className="scene-part part-two" /><span className="scene-part part-three" /><span className="scene-part part-four" />
      </motion.div>}
      <div className="environment-particles">{Array.from({ length: immersive ? 42 : heavy ? 22 : 9 }, (_, index) => <b key={index} style={{ "--particle": index, left: `${(index * 29 + 7) % 96}%`, top: `${(index * 17 + 5) % 94}%` } as CSSProperties} />)}</div>
    </div>
  );
}

function getIndustryScene(id: string, category: string) {
  if (id === "school") return "school";
  if (["college", "coaching", "musicschool"].includes(id) || category === "Education") return "books";
  if (["gym", "yoga"].includes(id) || category === "Fitness & Wellness") return "fitness";
  if (["restaurant", "bakery"].includes(id) || category === "Food & Beverage") return "food";
  if (["dentist", "vet"].includes(id) || category === "Healthcare") return "health";
  if (["construction", "architect", "interior", "furniture", "carpenter-3d"].includes(id) || category === "Construction & Design") return "build";
  if (["travel", "hotel", "eventplanner"].includes(id) || category === "Hospitality & Travel") return "travel";
  if (["photographer", "portfolio"].includes(id) || category === "Creative") return "creative";
  if (category === "Technology & Software") return "tech";
  if (category === "Professional Services") return "finance";
  if (category === "Retail") return "retail";
  return "community";
}
