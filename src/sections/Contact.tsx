import { FiMail, FiGithub, FiMapPin } from "react-icons/fi";
import { profile } from "../data/content";
import { Reveal } from "../components/Reveal";
import { MagneticButton } from "../components/MagneticButton";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative py-28 md:py-40 border-t border-white/5 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(circle at 35% 25%, rgba(139,123,255,0.18), transparent 60%), radial-gradient(circle at 70% 60%, rgba(63,226,224,0.12), transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="eyebrow mb-4">Get In Touch</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="section-heading text-4xl md:text-6xl font-semibold text-gradient mb-6">
            Let's Build Something Great.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-silver-dim text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Have an interesting project or opportunity? Let's connect and
            create something meaningful.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <MagneticButton as="a" href={`mailto:${profile.email}`} variant="solid">
              <FiMail /> Contact Me
            </MagneticButton>
            <MagneticButton
              as="a"
              href={profile.github}
              variant="outline"
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub /> GitHub
            </MagneticButton>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-silver-dim">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 hover:text-electric transition-colors"
            >
              <FiMail /> {profile.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <FiMapPin /> {profile.location}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
