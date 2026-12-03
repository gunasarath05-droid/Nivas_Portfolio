"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { profile } from "@/lib/data";

// The closing headline grows to full size as it scrolls into place.
export function ContactHeadline() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.55"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.7, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  const lineX = useTransform(scrollYProgress, [0, 1], ["-14%", "0%"]);
  const line2X = useTransform(scrollYProgress, [0, 1], ["14%", "0%"]);

  return (
    <motion.h2 ref={ref} className="contact-big" style={{ scale, opacity }}>
      <motion.span style={{ x: lineX }}>Let’s make</motion.span>
      <motion.span style={{ x: line2X }}>
        something <em>bold.</em>
      </motion.span>
    </motion.h2>
  );
}

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="contact-item"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${profile.email}`;
        }
      }}
    >
      <span className="ci-label">Email · {copied ? "Copied ✓" : "click to copy"}</span>
      <span className="ci-value">{profile.email}</span>
    </button>
  );
}
