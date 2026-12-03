"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

type Service = { n: string; title: string; tool: string; items: string[]; image: string; tone: string };

// Cards that stick and stack; each one shrinks back as the next slides over it.
export function Services({ services }: { services: Service[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className="stack">
      {services.map((s, i) => (
        <StackCard key={s.n} s={s} i={i} total={services.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}

function StackCard({ s, i, total, progress }: { s: Service; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.05]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, i === total - 1 ? 0 : 0.45]);

  return (
    <div className="stack-slot" style={{ top: `calc(96px + ${i * 22}px)` }}>
      <motion.article className={`stack-card tone-${s.tone}`} style={{ scale }}>
        <div className="stack-text">
          <span className="stack-n">{s.n}</span>
          <h3>{s.title}</h3>
          <span className="stack-tool">{s.tool}</span>
          <ul>
            {s.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </div>
        <div className="stack-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.image} alt="" loading="lazy" />
        </div>
        <motion.div className="stack-dim" style={{ opacity: dim }} aria-hidden />
      </motion.article>
    </div>
  );
}
