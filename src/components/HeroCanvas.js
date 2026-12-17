"use client";

import { useEffect, useRef } from "react";
import { mountHeroEngine } from "./hero-engine";

export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    document.documentElement.classList.add("gl");
    let cleanup = () => {
      document.documentElement.classList.remove("gl");
    };

    try {
      cleanup = mountHeroEngine(canvas);
    } catch {
      document.documentElement.classList.remove("gl");
      document.querySelectorAll(".beat").forEach((el) => {
        el.removeAttribute("style");
      });
    }

    return () => {
      cleanup();
    };
  }, []);

  return <canvas id="cloud" ref={canvasRef} aria-hidden="true" />;
}
