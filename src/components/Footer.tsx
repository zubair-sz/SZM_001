import { lazy, Suspense } from "react";
import type { DeviceTier } from "../hooks/useDeviceCapability";

const FooterOrb = lazy(() =>
  import("./FooterOrb").then((module) => ({ default: module.FooterOrb }))
);

export function Footer({ tier }: { tier: DeviceTier }) {
  return (
    <footer className="relative bg-void border-t border-white/5 py-10 px-6">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs tracking-[0.15em] uppercase text-silver-dim/70 order-2 sm:order-1">
          Designed &amp; Developed by Mohammed Zubair
        </p>
        {tier !== "low" && (
          <div className="order-1 sm:order-2">
            <Suspense fallback={null}>
              <FooterOrb />
            </Suspense>
          </div>
        )}
      </div>
    </footer>
  );
}
