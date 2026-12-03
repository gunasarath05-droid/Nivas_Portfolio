"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import type { Piece } from "@/lib/data";

export function Gallery({ pieces, title, masonry }: { pieces: Piece[]; title: string; masonry?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + pieces.length) % pieces.length)),
    [pieces.length],
  );

  useEffect(() => {
    if (open === null) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    [1, -1].forEach((d) => {
      new Image().src = pieces[(open + d + pieces.length) % pieces.length].src;
    });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
  }, [open, step, pieces]);

  const piece = open === null ? null : pieces[open];

  return (
    <>
      <div className={masonry ? "gallery gallery-masonry" : "gallery"}>
        {pieces.map((p, i) => (
          <motion.button
            key={p.src}
            type="button"
            className="gallery-item"
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            aria-label={`Open ${p.title ?? `${title}, piece ${i + 1}`}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.title ?? `${title}, piece ${i + 1}`} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
            {p.title && <span className="gallery-cap">{p.title}</span>}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {piece && open !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} viewer`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && setOpen(null)}
          >
            <div className="lb-bar">
              <span className="lb-title">{piece.title ?? title}</span>
              <span className="lb-count">
                {open + 1} / {pieces.length}
              </span>
              {piece.href && (
                <a className="lb-link" href={piece.href} target="_blank" rel="noopener noreferrer">
                  Behance ↗
                </a>
              )}
              <button className="lb-btn lb-close" type="button" onClick={() => setOpen(null)} aria-label="Close" autoFocus>
                <svg viewBox="0 0 24 24" className="ico"><path d="m6.5 6.5 11 11M17.5 6.5l-11 11" /></svg>
              </button>
            </div>
            <div className="lb-stage" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={piece.src}
                  src={piece.src}
                  alt={piece.title ?? `${title}, piece ${open + 1}`}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) step(1);
                    else if (info.offset.x > 60) step(-1);
                  }}
                />
              </AnimatePresence>
            </div>
            <button className="lb-btn lb-nav lb-prev" type="button" onClick={() => step(-1)} aria-label="Previous">
              <svg viewBox="0 0 24 24" className="ico"><path d="M14.5 6.5 9 12l5.5 5.5" /></svg>
            </button>
            <button className="lb-btn lb-nav lb-next" type="button" onClick={() => step(1)} aria-label="Next">
              <svg viewBox="0 0 24 24" className="ico"><path d="m9.5 6.5 5.5 5.5-5.5 5.5" /></svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
