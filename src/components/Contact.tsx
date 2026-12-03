"use client";

import { useState } from "react";
import { profile } from "@/lib/data";
import { useCity } from "./City";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="contact-item contact-copy"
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

export function ExploreLink({ children, className = "text-link" }: { children: React.ReactNode; className?: string }) {
  const { explore } = useCity();
  return (
    <button type="button" className={className} onClick={explore}>
      {children}
    </button>
  );
}
