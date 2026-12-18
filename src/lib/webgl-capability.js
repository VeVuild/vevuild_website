export function shouldEnableWebGL() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  if (navigator.connection?.saveData) {
    return false;
  }
  if (
  typeof navigator.hardwareConcurrency === "number" &&
  navigator.hardwareConcurrency <= 1
  ) {
    return false;
  }
  if (
    typeof navigator.deviceMemory === "number" &&
    navigator.deviceMemory <= 2
  ) {
    return false;
  }
  try {
    const probe = document.createElement("canvas");
    return Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
  } catch {
    return false;
  }
}

export function scheduleOnIdle(callback) {
  if (typeof window === "undefined") return () => {};

  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(callback, { timeout: 800 });
    return () => window.cancelIdleCallback(id);
  }

  const id = window.setTimeout(callback, 120);
  return () => window.clearTimeout(id);
}
