"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { projects, type Category } from "@/lib/data";

const FILTERS: ("All" | Category)[] = ["All", "Social", "Branding", "Photography"];

export function Work() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const list = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter work">
        {FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            className={`filter ${filter === f ? "is-on" : ""}`}
            onClick={() => setFilter(f)}
            type="button"
          >
            {filter === f && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
            <span className="filter-label">{f}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="projects">
        <AnimatePresence mode="popLayout">
          {list.map((p) => {
            const idx = projects.indexOf(p);
            return (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={`project-wrap ${idx === 0 ? "is-wide" : ""}`}
              >
                <Link href={`/work/${p.slug}`} className="project">
                  <span className="project-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.cover} alt="" loading="lazy" decoding="async" />
                    <span className="project-open" aria-hidden>
                      View project
                      <svg viewBox="0 0 24 24" className="ico">
                        <path d="M7 17 17 7M9 7h8v8" />
                      </svg>
                    </span>
                  </span>
                  <span className="project-meta">
                    <span className="project-index">0{idx + 1}</span>
                    <span className="project-text">
                      <span className="project-title">{p.title}</span>
                      <span className="project-blurb">{p.blurb}</span>
                    </span>
                    <span className="project-tags">
                      <span>{p.category}</span>
                      {p.tools.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                      <span>{p.pieces.length} pieces</span>
                    </span>
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
