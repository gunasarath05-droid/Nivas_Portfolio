"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

// A wide cover that opens up from inset to full width while its image drifts slower than the page.
export function ParallaxCover({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const clipPath = useTransform(scrollYProgress, (v) => {
    const t = Math.min(1, v / 0.45);
    return `inset(0 ${(6 * (1 - t)).toFixed(2)}% round ${(28 * (1 - t)).toFixed(1)}px)`;
  });

  return (
    <motion.div ref={ref} className="pp-cover" style={{ clipPath }}>
      <motion.img src={src} alt="" style={{ y }} />
    </motion.div>
  );
}
