"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

type Entry = { year: string; title: string; place: string; note: string };

// A line that draws itself down the timeline as you scroll; each entry fades in when reached.
export function Timeline({ entries }: { entries: Entry[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="tl">
      <span className="tl-track" aria-hidden>
        <motion.span style={{ scaleY: draw }} />
      </span>
      {entries.map((e, i) => (
        <motion.li
          key={e.year + e.title}
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -25% 0px" }}
          transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="tl-dot" aria-hidden />
          <span className="tl-year">{e.year}</span>
          <span className="tl-title">{e.title}</span>
          <span className="tl-place">
            {e.place}
            {e.note && <> · {e.note}</>}
          </span>
        </motion.li>
      ))}
    </ol>
  );
}
