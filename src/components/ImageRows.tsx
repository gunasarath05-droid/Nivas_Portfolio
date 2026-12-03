"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

// Two rows of work sliding in opposite directions as the page scrolls.
export function ImageRows({ top, bottom }: { top: string[]; bottom: string[] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-28%", "0%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 2]);

  return (
    <section ref={ref} className="rows" aria-label="More work">
      <motion.div className="rows-tilt" style={{ rotate }}>
        <motion.div className="row" style={{ x: x1 }}>
          {top.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt="" loading="lazy" />
          ))}
        </motion.div>
        <motion.div className="row" style={{ x: x2 }}>
          {bottom.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={src} alt="" loading="lazy" />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
