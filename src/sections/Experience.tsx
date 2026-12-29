import { experience, education } from "../data/content";
import { Reveal } from "../components/Reveal";
import { FiAward, FiMapPin } from "react-icons/fi";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-28 md:py-40 border-t border-white/5"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="eyebrow mb-4 text-center">Career</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="section-heading text-4xl md:text-5xl font-semibold text-gradient text-center mb-16">
            My Journey
          </h2>
        </Reveal>

        <div className="relative pl-8 md:pl-12 border-l border-white/10">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={0.08 * i} y={30}>
              <div className="relative pb-14 last:pb-0">
                <span className="absolute -left-[41px] md:-left-[57px] top-1.5 h-3 w-3 rounded-full bg-electric shadow-[0_0_12px_rgba(139,123,255,0.85)]" />
                <p className="text-xs tracking-[0.2em] uppercase text-electric mb-2">
                  {job.period}
                </p>
                <h3 className="font-display text-xl md:text-2xl text-silver font-semibold">
                  {job.role}
                </h3>
                <p className="text-silver-dim mb-4">
                  {job.company} &middot; {job.location}
                </p>
                <ul className="space-y-1.5">
                  {job.responsibilities.map((r) => (
                    <li
                      key={r}
                      className="text-sm text-silver-dim/80 flex items-start gap-2"
                    >
                      <span className="mt-1.5 h-1 w-1 rounded-full bg-silver-dim shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div id="education" className="mt-20 pt-20 border-t border-white/5">
          <Reveal>
            <p className="eyebrow mb-4 text-center">Education</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="max-w-md mx-auto text-center rounded-3xl border border-white/10 bg-white/[0.035] p-8">
              <FiAward className="mx-auto mb-4 text-3xl text-electric" aria-hidden="true" />
              <h3 className="font-display text-xl md:text-2xl text-silver font-semibold mb-2">
                {education.degree}
              </h3>
              <p className="text-silver-dim">{education.institution}</p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-silver-dim/70">
                <FiMapPin aria-hidden="true" />
                {education.location} &middot; Graduated {education.graduated}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
