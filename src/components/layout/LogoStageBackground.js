"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { scheduleOnIdle, shouldEnableWebGL } from "../../lib/webgl-capability";

const LogoStageCanvas = dynamic(() => import("./LogoStageCanvas"), {
  ssr: false,
  loading: () => null,
});

export default function LogoStageBackground() {
  const pathname = usePathname();
  const isHome = !pathname || pathname === "/";
  const [enableCanvas, setEnableCanvas] = useState(false);

  useEffect(() => {
    if (isHome) return undefined;

    const syncScrollUI = () => {
      const sy = window.scrollY || 0;
      const main = document.getElementById("main");
      const maxScroll = main
        ? Math.max(1, main.offsetHeight - window.innerHeight)
        : 1;
      const prog = Math.min(1, Math.max(0, sy / maxScroll));
      const progressFill = document.getElementById("svc-progress-fill");
      if (progressFill) {
        progressFill.style.transform = `scaleX(${prog.toFixed(4)})`;
      }
    };

    window.addEventListener("scroll", syncScrollUI, { passive: true });
    window.addEventListener("resize", syncScrollUI, { passive: true });
    syncScrollUI();

    return () => {
      window.removeEventListener("scroll", syncScrollUI);
      window.removeEventListener("resize", syncScrollUI);
    };
  }, [isHome, pathname]);

  useEffect(() => {
    if (isHome) return undefined;
    if (!shouldEnableWebGL()) return undefined;

    let cancelled = false;
    let cancelIdle = () => {};

    const rafId = requestAnimationFrame(() => {
      cancelIdle = scheduleOnIdle(() => {
        if (!cancelled) setEnableCanvas(true);
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      cancelIdle();
    };
  }, [isHome]);

  return (
    <div
      className="logo-stage-background"
      data-home={isHome ? "true" : "false"}
      aria-hidden="true"
    >
      {!isHome && enableCanvas ? <LogoStageCanvas /> : null}
      <div className="svc-bg-vignette" />
      <div className="svc-progress-track">
        <span className="svc-progress-fill" id="svc-progress-fill" />
      </div>
    </div>
  );
}
