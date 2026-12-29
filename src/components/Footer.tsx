import { lazy, Suspense } from "react";
import type { DeviceTier } from "../hooks/useDeviceCapability";
import { FiGithub } from "react-icons/fi";
import { profile } from "../data/content";

const FooterOrb = lazy(() => import("./FooterOrb"));

export function Footer({ tier }: { tier: DeviceTier }) {
  return (
    <footer className="relative border-t border-white/5 py-10 px-6">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs tracking-[0.15em] uppercase text-silver-dim/70 order-2 sm:order-1">
          Designed &amp; Developed by Mohammed Zubair
        </p>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="Visit Mohammed Zubair on GitHub"
          className="inline-flex items-center gap-2 text-xs text-silver-dim hover:text-electric transition-colors order-2 sm:order-2"
        >
          <FiGithub aria-hidden="true" className="text-base" />
          GitHub
        </a>
        {tier !== "low" && (
          <div className="order-1 sm:order-3">
            <Suspense fallback={<div className="w-20 h-20" />}>
              <FooterOrb />
            </Suspense>
          </div>
        )}
      </div>
    </footer>
  );
}
