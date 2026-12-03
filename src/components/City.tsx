"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

// The Slop New York simulation (public/city) runs in a fixed iframe behind every page. It lives in the root layout,
// so it keeps running across route changes. "Explore" hands it the screen; "Back" returns it to an aerial backdrop.

type CityState = {
  exploring: boolean;
  ready: boolean;
  progress: number;
  explore: () => void;
  back: () => void;
};

const CityContext = createContext<CityState | null>(null);

export function useCity() {
  const ctx = useContext(CityContext);
  if (!ctx) throw new Error("useCity must be used inside <CityProvider>");
  return ctx;
}

export function CityProvider({ children }: { children: React.ReactNode }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [exploring, setExploring] = useState(false);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);

  const send = (type: "explore" | "folio") =>
    frame.current?.contentWindow?.postMessage({ type }, window.location.origin);

  const explore = useCallback(() => {
    setExploring(true);
    send("explore");
    requestAnimationFrame(() => frame.current?.focus());
  }, []);

  const back = useCallback(() => {
    setExploring(false);
    send("folio");
  }, []);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || !e.data) return;
      if (e.data.type === "city-progress") setProgress(e.data.value);
      if (e.data.type === "city-ready") {
        setReady(true);
        setProgress(100);
      }
      if (e.data.type === "city-request-folio") back();
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [back]);

  useEffect(() => {
    document.documentElement.classList.toggle("exploring", exploring);
    document.documentElement.classList.toggle("city-ready", ready);
  }, [exploring, ready]);

  return (
    <CityContext.Provider value={{ exploring, ready, progress, explore, back }}>
      <iframe
        ref={frame}
        className="city-frame"
        // Vercel serves the folder's index at /city/ (and 404s /city/index.html); `next dev` only serves the file path
        src={process.env.NODE_ENV === "development" ? "/city/index.html" : "/city/"}
        title="Live 3D Manhattan"
        tabIndex={exploring ? 0 : -1}
        aria-hidden={!exploring}
        allow="autoplay; fullscreen; gamepad"
      />
      <div className="city-veil" aria-hidden />
      {children}
      <button className="back-folio" type="button" onClick={back} hidden={!exploring} title="Back to the portfolio [P]">
        <span className="bullet">NM</span>
        <span>Back to portfolio</span>
        <kbd>P</kbd>
      </button>
    </CityContext.Provider>
  );
}

export function CityPill() {
  const { ready, progress } = useCity();
  return (
    <div className={`city-pill ${ready ? "is-ready" : ""}`} aria-live="polite">
      <span className="pill-dot" aria-hidden />
      {ready ? (
        <span>Live: real-time 3D Manhattan, rendered in your browser</span>
      ) : (
        <span>
          Building 3D Manhattan… <b>{progress}%</b>
        </span>
      )}
    </div>
  );
}
