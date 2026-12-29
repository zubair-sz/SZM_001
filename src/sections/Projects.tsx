import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiCode,
  FiDatabase,
  FiExternalLink,
  FiGithub,
  FiServer,
  FiShield,
  FiTool,
  FiLayers,
  FiMonitor,
  FiCheckCircle,
} from "react-icons/fi";
import { projects } from "../data/content";
import { Reveal } from "../components/Reveal";

const projectCategories = ["All", "Backend", "Automation", "Management"] as const;
type ProjectCategory = (typeof projectCategories)[number];

const categoryByProject: Record<string, Exclude<ProjectCategory, "All">> = {
  "mf-erp": "Backend",
  kitecyber: "Automation",
  "laser-shop": "Management",
  "room-mgmt": "Management",
};

const technologyIcons = {
  Java: FiCode,
  "Java 25": FiCode,
  "Spring Boot": FiServer,
  WebFlux: FiLayers,
  R2DBC: FiDatabase,
  PostgreSQL: FiDatabase,
  MongoDB: FiDatabase,
  JWT: FiShield,
  Flyway: FiTool,
  TypeScript: FiCode,
  Playwright: FiCheckCircle,
  "API Testing": FiCheckCircle,
  Allure: FiCheckCircle,
  "React.js": FiMonitor,
  "Node.js": FiServer,
  "Express.js": FiServer,
};

export function Projects() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const visibleProjects =
    category === "All"
      ? projects
      : projects.filter((project) => categoryByProject[project.id] === category);

  return (
    <section
      id="projects"
      className="relative py-28 md:py-40 border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow mb-4 text-center">Portfolio</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="section-heading text-4xl md:text-5xl font-semibold text-gradient text-center mb-16">
            Things I've Built
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter projects">
            {projectCategories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-4 py-2 text-xs tracking-wide transition-colors ${
                  category === item
                    ? "border-electric/60 bg-electric/15 text-electric"
                    : "border-white/10 text-silver-dim hover:border-electric/40 hover:text-silver"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="space-y-8">
          {visibleProjects.map((project, i) => (
            <Reveal key={project.id} delay={0.05 * i} y={50}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-3xl glass-panel p-8 md:p-10"
    >
      <motion.div
        className="absolute -inset-20 opacity-0 group-hover:opacity-100 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(139,123,255,0.14), transparent 60%)",
        }}
        transition={{ duration: 0.4 }}
      />

      <div className="relative grid md:grid-cols-[auto_1fr] gap-6 md:gap-10">
        <span className="font-display text-5xl md:text-6xl text-white/10 select-none">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div>
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-silver mb-3">
            {project.title}
          </h3>

          <p className="text-silver-dim leading-relaxed mb-5 max-w-2xl">
            {project.description}
          </p>

          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 mb-6 max-w-2xl">
            {project.highlights.map((h) => (
              <li
                key={h}
                className="text-sm text-silver-dim/80 flex items-start gap-2"
              >
                <span className="mt-1.5 h-1 w-1 rounded-full bg-electric shrink-0" />
                {h}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech, ti) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, y: 8 }}
                animate={
                  hovered
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0.7, y: 0 }
                }
                transition={{ delay: ti * 0.03, duration: 0.3 }}
                className="inline-flex items-center gap-1.5 text-xs tracking-wide text-electric/90 border border-electric/25 rounded-full px-3 py-1"
              >
                {(() => {
                  const Icon =
                    technologyIcons[tech as keyof typeof technologyIcons] ?? FiCode;
                  return <Icon aria-hidden="true" className="shrink-0" />;
                })()}
                <span>{tech}</span>
              </motion.span>
            ))}
          </div>

          <div className="flex items-center gap-5 text-sm text-silver-dim">
            <span className="inline-flex items-center gap-1.5 opacity-60 cursor-not-allowed">
              <FiGithub /> Code
            </span>
            <span className="inline-flex items-center gap-1.5 opacity-60 cursor-not-allowed">
              <FiExternalLink /> Live Demo
            </span>
            <span className="text-xs italic text-silver-dim/50">
              links coming soon
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
