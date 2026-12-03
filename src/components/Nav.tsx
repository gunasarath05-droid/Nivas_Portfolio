"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCity } from "./City";

export function Nav() {
  const { explore } = useCity();
  const path = usePathname();
  const home = path === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const to = (hash: string) => (home ? hash : `/${hash}`);

  return (
    <nav className={`nav ${scrolled ? "is-scrolled" : ""}`} aria-label="Main">
      <Link className="nav-mark" href="/" aria-label="Nivas M, home">
        <span className="bullet">NM</span>
        <span>Nivas M</span>
      </Link>
      <div className="nav-links">
        <Link href={to("#work")}>Work</Link>
        <Link href={to("#about")}>About</Link>
        <Link href={to("#contact")}>Contact</Link>
        <button className="nav-explore" type="button" onClick={explore}>
          <span className="nav-explore-long">Explore the city</span>
          <span className="nav-explore-short">Explore</span>
        </button>
      </div>
    </nav>
  );
}
