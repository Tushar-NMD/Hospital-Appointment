"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * Editorial top scroll progress bar rendered exclusively on the landing page.
 */
export default function LandingScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-[75px] z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#1E4545] via-[#4D8276] to-[#8CB9A8]"
    />
  );
}
