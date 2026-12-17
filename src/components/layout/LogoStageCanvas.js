"use client";

import { useEffect, useRef } from "react";
import { mountLogoStage } from "../../lib/logo-stage";

export default function LogoStageCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let cleanup = () => {};
    try {
      cleanup = mountLogoStage(canvas);
    } catch {
      cleanup = () => {};
    }

    return () => {
      cleanup();
    };
  }, []);

  return <canvas id="svc-bg-canvas" ref={canvasRef} />;
}
