"use client";

import { useCallback } from "react";
import { useReportWebVitals } from "next/web-vitals";

const sentIds = new Set();

export default function WebVitalsReporter() {
  const handleMetric = useCallback((metric) => {
    if (!metric?.id || sentIds.has(metric.id)) return;
    sentIds.add(metric.id);

    const payload = JSON.stringify({
      id: metric.id,
      name: metric.name,
      value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
      rating: metric.rating,
      navigationType: metric.navigationType,
      path: typeof window !== "undefined" ? window.location.pathname : "/",
    });

    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/vitals", blob);
    }
  }, []);

  useReportWebVitals(handleMetric);

  return null;
}
