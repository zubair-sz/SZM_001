import { useEffect, useState } from "react";

export type DeviceTier = "high" | "medium" | "low";

function detectTier(): DeviceTier {
  if (typeof window === "undefined") return "high";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) return "low";

  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const isSmallScreen = window.innerWidth < 768;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

  let canvas: HTMLCanvasElement | null = null;
  let gl: WebGLRenderingContext | null = null;
  try {
    canvas = document.createElement("canvas");
    gl = (canvas.getContext("webgl2") ||
      canvas.getContext("webgl")) as WebGLRenderingContext | null;
  } catch {
    gl = null;
  }

  if (!gl) return "low";

  if (coarsePointer && isSmallScreen) {
    if (cores <= 4 || memory <= 4) return "low";
    return "medium";
  }

  if (cores <= 4 || memory <= 4) return "medium";

  return "high";
}

export function useDeviceCapability(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>(() => detectTier());

  useEffect(() => {
    setTier(detectTier());
  }, []);

  return tier;
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const listener = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  return reduced;
}
