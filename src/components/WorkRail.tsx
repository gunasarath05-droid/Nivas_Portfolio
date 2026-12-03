"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { profile, projects } from "@/lib/data";

// Pinned horizontal rail: scrolling down moves the projects sideways. Below 820px it becomes a plain vertical list.
export function WorkRail() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(true);

  // Layout mode first; the distance is measured after the track has its horizontal layout
  useLayoutEffect(() => {
    const mode = () => setPinned(window.innerWidth >= 820);
    mode();
    window.addEventListener("resize", mode);
    return () => window.removeEventListener("resize", mode);
  }, []);

  useLayoutEffect(() => {
    const el = track.current;
    if (!el || !pinned) return setDistance(0);
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    // The cards' size settles once styles and fonts are in, so watch them as well as the track
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    Array.from(el.children).forEach((c) => ro.observe(c));
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="work"
      ref={section}
      className={`rail ${pinned ? "is-pinned" : ""}`}
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className="rail-pin">
        <div className="rail-head">
          <span className="eyebrow">Selected work</span>
          <h2 className="section-title">
            Things I’ve <em>made</em>
          </h2>
        </div>

        <motion.div ref={track} className="rail-track" style={pinned ? { x } : undefined}>
          {projects.map((p, i) => (
            <RailCard key={p.slug} index={i} pinned={pinned}>
              <Link href={`/work/${p.slug}/`} className="rail-card">
                <span className="rail-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.cover} alt="" loading={i === 0 ? "eager" : "lazy"} />
                </span>
                <span className="rail-info">
                  <span className="rail-num">0{i + 1}</span>
                  <span className="rail-title">{p.title}</span>
                  <span className="rail-blurb">{p.blurb}</span>
                  <span className="rail-tags">
                    {[p.category, ...p.tools, `${p.pieces.length} pieces`].map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                </span>
              </Link>
            </RailCard>
          ))}
          <RailCard index={projects.length} pinned={pinned}>
            <a className="rail-card rail-more" href={profile.behance} target="_blank" rel="noopener noreferrer">
              <span className="rail-more-big">More on Behance</span>
              <span className="rail-more-arrow" aria-hidden>
                ↗
              </span>
            </a>
          </RailCard>
        </motion.div>

        {pinned && (
          <div className="rail-bar" aria-hidden>
            <motion.span style={{ scaleX: bar }} />
          </div>
        )}
      </div>
    </section>
  );
}

function RailCard({ children, index, pinned }: { children: React.ReactNode; index: number; pinned: boolean }) {
  if (pinned) return <div className="rail-item">{children}</div>;
  return (
    <motion.div
      className="rail-item"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
