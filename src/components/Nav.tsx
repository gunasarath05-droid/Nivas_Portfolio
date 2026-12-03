"use client";

import Link from "next/link";
import { motion, useScroll, useSpring } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Nav() {
  const home = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const to = (hash: string) => (home ? hash : `/${hash}`);

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden />
      <nav className={`nav ${scrolled ? "is-scrolled" : ""}`} aria-label="Main">
        <Link className="nav-mark" href="/" aria-label="Nivas M, home">
          <span className="bullet">NM</span>
          <span>Nivas M</span>
        </Link>
        <div className="nav-links">
          <Link href={to("#work")}>Work</Link>
          <Link href={to("#services")}>Services</Link>
          <Link href={to("#about")}>About</Link>
          <Link className="nav-cta" href={to("#contact")}>
            Let’s talk
          </Link>
        </div>
      </nav>
    </>
  );
}
