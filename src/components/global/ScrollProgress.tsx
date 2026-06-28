"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  // 1. Track the vertical scroll progression (value between 0 and 1)
  const { scrollYProgress } = useScroll();

  // 2. Wrap scrollYProgress with useSpring for a smooth, premium easing effect.
  // We use slightly higher damping and moderate stiffness for an organic, responsive transition.
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001
  });

  return (
    <motion.div
      id="scroll-progress-bar"
      className="fixed top-0 left-0 right-0 h-[3px] bg-primary origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}
