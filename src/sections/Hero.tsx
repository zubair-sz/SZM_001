import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MagneticButton } from "../components/MagneticButton";
import { profile } from "../data/content";
import { gsap } from "../lib/smoothScroll";
import type { DeviceTier } from "../hooks/useDeviceCapability";

const HeroScene = lazy(() =>
  import("../components/HeroScene").then((module) => ({
    default: module.HeroScene,
  }))
);

export function Hero({ tier }: { tier: DeviceTier }) {
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    if (tier === "low") return;
    const timeout = window.setTimeout(() => setSceneReady(true), 1200);
    return () => window.clearTimeout(timeout);
  }, [tier]);

  useEffect(() => {
    if (!scrollHintRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(scrollHintRef.current, {
        opacity: 0,
        y: 20,
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "20% top",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  const handleScrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden bg-void"
    >
      <div className="absolute inset-0">
        {sceneReady || tier === "low" ? (
          <Suspense fallback={null}>
            <HeroScene tier={tier} />
          </Suspense>
        ) : null}
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-void/20 via-transparent to-void pointer-events-none" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow mb-6"
        >
          {profile.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-8xl font-semibold tracking-tight text-gradient glow-electric"
        >
          {profile.name.toUpperCase()}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 font-display text-lg md:text-xl tracking-wide text-silver-dim"
        >
          {profile.title}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-xl text-sm md:text-base text-silver-dim/90 leading-relaxed"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            onClick={() => handleScrollTo("#projects")}
            variant="solid"
          >
            Explore My Work
          </MagneticButton>
          <MagneticButton
            as="a"
            href="/resume.pdf"
            variant="outline"
          >
            Download Resume
          </MagneticButton>
        </motion.div>
      </div>

      <div
        ref={scrollHintRef}
        className="absolute bottom-10 inset-x-0 z-10 flex flex-col items-center gap-2 text-silver-dim"
      >
        <span className="text-[0.65rem] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-silver-dim to-transparent relative overflow-hidden">
          <motion.div
            className="absolute inset-x-0 top-0 h-3 bg-electric"
            animate={{ y: [0, 28, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </section>
  );
}
