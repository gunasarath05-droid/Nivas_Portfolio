"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { CityPill, useCity } from "./City";

const WORDS = ["social media", "logo branding", "packaging", "photography", "retouching"];
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { explore } = useCity();
  const [i, setI] = useState(0);
  const { scrollY } = useScroll();
  const fade = useTransform(scrollY, [0, 520], [1, 0]);
  const lift = useTransform(scrollY, [0, 520], [0, -60]);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <header id="top" className="hero">
      <motion.div className="hero-inner" style={{ opacity: fade, y: lift }}>
        <motion.p
          className="kicker"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <span className="kicker-dot" aria-hidden />
          Available for work · {profile.location}
        </motion.p>

        <h1 className="hero-name" aria-label={profile.name}>
          {profile.name.split("").map((ch, k) => (
            <motion.span
              key={k}
              aria-hidden
              className="hero-letter"
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 1, delay: 0.1 + k * 0.05, ease }}
            >
              {ch === " " ? " " : ch}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="hero-role"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease }}
        >
          Graphic designer for{" "}
          <span className="rotator">
            <AnimatePresence mode="wait">
              <motion.em
                key={WORDS[i]}
                initial={{ y: "60%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-60%", opacity: 0 }}
                transition={{ duration: 0.45, ease }}
              >
                {WORDS[i]}
              </motion.em>
            </AnimatePresence>
          </span>
          <br />
          that stays bold, clear and on-brand.
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease }}
        >
          <a className="btn btn-taxi" href="#work">
            View work
          </a>
          <button className="btn btn-glass" type="button" onClick={explore}>
            <svg viewBox="0 0 24 24" className="ico" aria-hidden>
              <path d="m5.2 10.5 1.4-4.1A2.2 2.2 0 0 1 8.7 4.8h6.6a2.2 2.2 0 0 1 2.1 1.6l1.4 4.1" />
              <rect x="3" y="10.5" width="18" height="6.5" rx="2" />
              <path d="M6 17v2.6M18 17v2.6" />
            </svg>
            Drive through my city
          </button>
        </motion.div>
      </motion.div>

      <CityPill />
      <a className="scroll-cue" href="#work" aria-label="Scroll to work">
        <span />
      </a>
    </header>
  );
}
