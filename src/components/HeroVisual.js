"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { scheduleOnIdle, shouldEnableWebGL } from "../lib/webgl-capability";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

export default function HeroVisual() {
  const [enableCanvas, setEnableCanvas] = useState(false);

  useEffect(() => {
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
  }, []);

  return enableCanvas ? <HeroCanvas /> : null;
}
