"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useIndustry } from "@/context/IndustryContext";

/** Reusable hero-grade 3D graphic for every data-driven industry demo. */
export function Demo3DGraphic() {
  const { customization } = useIndustry();
  const reduceMotion = useReducedMotion();
  const mode = customization.threeD;
  if (mode === "off") return null;

  const heavy = mode === "heavy";
  const spin = reduceMotion ? {} : { rotateX: [0, 360], rotateY: [0, 180] };

  return (
    <div className={`demo-3d-graphic demo-3d-${mode}`} aria-hidden>
      <motion.div className="demo-3d-ring demo-3d-ring-one" animate={reduceMotion ? {} : { rotateZ: 360 }} transition={{ duration: heavy ? 9 : 18, repeat: Infinity, ease: "linear" }} />
      {heavy && <motion.div className="demo-3d-ring demo-3d-ring-two" animate={reduceMotion ? {} : { rotateZ: -360 }} transition={{ duration: 13, repeat: Infinity, ease: "linear" }} />}
      <motion.div className="demo-3d-cube demo-3d-cube-main" animate={spin} transition={{ duration: heavy ? 9 : 18, repeat: Infinity, ease: "linear" }}>
        <i /><i /><i /><i /><i /><i />
      </motion.div>
      {heavy && <>
        <motion.div className="demo-3d-cube demo-3d-cube-small cube-small-one" animate={reduceMotion ? {} : { rotateY: 360, y: [-10, 14, -10] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}><i /><i /><i /><i /><i /><i /></motion.div>
        <motion.div className="demo-3d-cube demo-3d-cube-small cube-small-two" animate={reduceMotion ? {} : { rotateX: 360, y: [10, -14, 10] }} transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}><i /><i /><i /><i /><i /><i /></motion.div>
        <div className="demo-3d-particles"><b /><b /><b /><b /><b /><b /></div>
      </>}
    </div>
  );
}
