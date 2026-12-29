import { about } from "../data/content";
import { Reveal } from "../components/Reveal";
import { GlassCard } from "../components/GlassCard";

const stats = [
  { value: "Java & Spring", label: "Core backend stack" },
  { value: "Reactive", label: "WebFlux / R2DBC APIs" },
  { value: "Secure by design", label: "JWT, OAuth 2.0, RBAC" },
  { value: "Full Stack", label: "React.js on the frontend" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-28 md:py-40 border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <Reveal>
            <p className="eyebrow mb-4">About</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-heading text-4xl md:text-5xl font-semibold text-gradient-aurora mb-8">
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
          <GlassCard className="p-8 md:p-10">
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <div key={stat.label} className="relative">
                  {i !== 0 && i !== 1 && (
                    <span className="absolute -top-3 left-0 right-0 h-px bg-white/5" />
                  )}
                  <p className="font-display text-lg md:text-xl font-semibold text-gradient-aurora mb-1">
                    {stat.value}
                  </p>
                  <p className="text-xs md:text-sm text-silver-dim/80 tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
