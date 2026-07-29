"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState } from "react";

/** Lightweight interactive 3D workshop: CSS preserves 3D while Framer Motion drives it. */
export function CarpenterScene() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(pointerY, { stiffness: 90, damping: 18 });
  const rotateY = useSpring(pointerX, { stiffness: 90, damping: 18 });
  const [active, setActive] = useState(false);

  return (
    <div
      className="carpenter-scene"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        pointerX.set((event.clientX - bounds.left - bounds.width / 2) / 15);
        pointerY.set((event.clientY - bounds.top - bounds.height / 2) / -15);
      }}
      onPointerLeave={() => { pointerX.set(0); pointerY.set(0); }}
      onClick={() => setActive((value) => !value)}
      role="button"
      tabIndex={0}
      aria-label="Interactive 3D woodwork model. Click to change its motion."
      onKeyDown={(event) => event.key === "Enter" && setActive((value) => !value)}
    >
      <div className="carpenter-grid" />
      <motion.div className="carpenter-world" style={{ rotateX, rotateY }}>
        <motion.div className="carpenter-halo carpenter-halo-one" animate={{ rotateZ: active ? 360 : 0 }} transition={{ duration: active ? 5 : 18, repeat: Infinity, ease: "linear" }} />
        <motion.div className="carpenter-halo carpenter-halo-two" animate={{ rotateZ: active ? -360 : 0 }} transition={{ duration: active ? 7 : 22, repeat: Infinity, ease: "linear" }} />
        <motion.div className="carpenter-cube" animate={{ rotateY: active ? 360 : [0, 8, -8, 0], rotateX: active ? [0, 15, -12, 0] : 0 }} transition={{ duration: active ? 8 : 6, repeat: Infinity, ease: "easeInOut" }}>
          <div className="cube-face cube-front"><span>CRAFT</span></div>
          <div className="cube-face cube-back" />
          <div className="cube-face cube-right" />
          <div className="cube-face cube-left" />
          <div className="cube-face cube-top" />
          <div className="cube-face cube-bottom" />
        </motion.div>
        <motion.div className="wood-plank plank-one" animate={{ y: [-10, 12, -10], rotateZ: [-8, 4, -8] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="wood-plank plank-two" animate={{ y: [12, -10, 12], rotateZ: [10, -5, 10] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="sawdust sawdust-one" animate={{ y: [-20, 70], opacity: [0, 1, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }} />
        <motion.div className="sawdust sawdust-two" animate={{ y: [-10, 90], opacity: [0, 0.8, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: "easeOut", delay: 1.2 }} />
      </motion.div>
      <p className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-xs font-bold uppercase tracking-[0.2em] text-amber-100/70">Move cursor · click to energize</p>
    </div>
  );
}
