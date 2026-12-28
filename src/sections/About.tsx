import { lazy, Suspense } from "react";
import { about } from "../data/content";
import { Reveal } from "../components/Reveal";
import type { DeviceTier } from "../hooks/useDeviceCapability";

const AboutVisual = lazy(() =>
  import("../components/AboutVisual").then((module) => ({
    default: module.AboutVisual,
  }))
);

export function About({ tier }: { tier: DeviceTier }) {
  return (
    <section
      id="about"
      className="relative py-28 md:py-40 bg-charcoal border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <Reveal>
            <p className="eyebrow mb-4">About</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-heading text-4xl md:text-5xl font-semibold text-gradient mb-8">
              {about.heading}
            </h2>
          </Reveal>
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.15 + i * 0.08}>
                <p className="text-silver-dim leading-relaxed text-base md:text-lg">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2} y={60}>
          <div className="relative aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 rounded-[2.5rem] glass-panel overflow-hidden">
              <Suspense fallback={null}>
                <AboutVisual tier={tier} />
              </Suspense>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
