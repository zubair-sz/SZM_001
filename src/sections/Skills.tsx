import { skillGroups } from "../data/content";
import { Reveal } from "../components/Reveal";
import { GlassCard } from "../components/GlassCard";
import {
  FiCode,
  FiDatabase,
  FiGitBranch,
  FiServer,
  FiShield,
  FiCheckCircle,
  FiTool,
  FiLayers,
  FiMonitor,
} from "react-icons/fi";

const categoryIcons = {
  Programming: FiCode,
  Backend: FiServer,
  "Reactive Programming": FiLayers,
  Frontend: FiMonitor,
  Security: FiShield,
  Testing: FiCheckCircle,
  Database: FiDatabase,
  Tools: FiTool,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative py-28 md:py-40 border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow mb-4 text-center">Capabilities</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="section-heading text-4xl md:text-5xl font-semibold text-gradient text-center mb-16">
            My Tech Arsenal
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={0.05 * i} y={30}>
              <GlassCard className="p-6 h-full">
                <h3 className="font-display text-sm tracking-[0.1em] uppercase text-electric mb-4 flex items-center gap-2">
                  {(() => {
                    const Icon =
                      categoryIcons[group.category as keyof typeof categoryIcons] ?? FiGitBranch;
                    return <Icon aria-hidden="true" className="shrink-0" />;
                  })()}
                  <span>{group.category}</span>
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="text-xs md:text-sm text-silver-dim bg-white/5 border border-white/5 rounded-full px-3 py-1.5 hover:text-silver hover:border-electric/40 transition-colors duration-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
