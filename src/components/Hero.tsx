"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { profile } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

// The portrait card's size and place at the top of the hero; the work photo opens out from exactly this rectangle.
const CARD_W = "clamp(180px, 18vw, 280px)";
const CARD_CY = "70vh";

// Pinned hero: Nivas's portrait sits under the name; on scroll the name splits apart and the card opens out into
// a full-screen piece of work.
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const leftX = useTransform(p, [0, 0.6], ["0vw", "-38vw"]);
  const rightX = useTransform(p, [0, 0.6], ["0vw", "38vw"]);
  const nameOpacity = useTransform(p, [0.35, 0.65], [1, 0]);
  // Clip the full-screen frame to the card rectangle, then open it to the edges
  const clipPath = useTransform(p, (v) => {
    const k = (1 - Math.min(1, v / 0.7)).toFixed(4);
    const half = `(0.575 * ${CARD_W})`;
    return `inset(calc((${CARD_CY} - ${half}) * ${k}) calc((50vw - 0.5 * ${CARD_W}) * ${k}) calc((100vh - ${CARD_CY} - ${half}) * ${k}) calc((50vw - 0.5 * ${CARD_W}) * ${k}) round calc(24px * ${k}))`;
  });
  // The portrait dissolves while the card is still small, so the swap to the work reads cleanly before it opens out
  const portrait = useRef<HTMLDivElement>(null);
  const portraitOpacity = useTransform(p, [0.03, 0.15], [1, 0]);
  const portraitScale = useTransform(p, [0, 0.15], [1, 1.12]);
  const imgScale = useTransform(p, [0, 1], [1.35, 1]);
  const metaOpacity = useTransform(p, [0, 0.15], [1, 0]);
  const captionOpacity = useTransform(p, [0.7, 0.85], [0, 1]);
  const captionY = useTransform(p, [0.7, 0.9], [40, 0]);

  return (
    <section ref={ref} className="hero" id="top">
      <div className="hero-pin">
        <motion.div className="hero-frame" style={{ clipPath }}>
          {/* A wide studio flat-lay on screens in landscape, the tall version on phones */}
          <picture className="hero-bg">
            <source media="(max-aspect-ratio: 4/5)" srcSet="/hero-tall.webp" />
            <motion.img src="/hero-wide.webp" alt="" style={{ scale: imgScale }} />
          </picture>
          <div className="hero-frame-shade" />
          <motion.div
            ref={portrait}
            className="hero-portrait"
            style={{ opacity: portraitOpacity, scale: portraitScale, width: CARD_W, top: CARD_CY }}
            initial={{ clipPath: "inset(100% 0 0 0 round 24px)" }}
            animate={{ clipPath: "inset(0% 0 0 0 round 24px)" }}
            transition={{ duration: 1.2, delay: 0.25, ease }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/nivas.webp" alt={`${profile.name}, graphic designer`} fetchPriority="high" />
          </motion.div>
          <motion.div className="hero-caption" style={{ opacity: captionOpacity, y: captionY }}>
            <span className="eyebrow">Selected work · 2022–2026</span>
            <span className="hero-caption-title">
              Designs for feeds,
              <br />
              brands and shelves.
            </span>
            <a className="btn btn-accent" href="#work">
              View work
            </a>
          </motion.div>
        </motion.div>

        <motion.h1 className="hero-name" style={{ opacity: nameOpacity }} aria-label={profile.name}>
          <motion.span className="hero-half" style={{ x: leftX }}>
            <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease }} className="hero-word">
              Nivas
            </motion.span>
          </motion.span>
          <motion.span className="hero-half" style={{ x: rightX }}>
            <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.08, ease }} className="hero-word">
              M.
            </motion.span>
          </motion.span>
        </motion.h1>

        <motion.div className="hero-meta" style={{ opacity: metaOpacity }}>
          <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4, ease }}>
            Graphic Designer
          </motion.span>
          <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease }} className="hero-scroll">
            Scroll
            <span className="hero-scroll-line" />
          </motion.span>
          <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.6, ease }}>
            {profile.location}
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
