/**
 * A full-viewport, fixed, infinitely-crisp animated gradient-mesh backdrop
 * (vector gradients, so it's sharp at any resolution — effectively a "4K+"
 * background with none of the weight of a raster image or a WebGL shader).
 * Sits behind every section; pure CSS, GPU-composited, and respects
 * prefers-reduced-motion.
 */
import { useEffect, useRef } from "react";

export function AuroraBackground() {
  const moonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const updateMoon = () => {
      frame = 0;
      const moon = moonRef.current;
      if (!moon) return;

      const scrollRange = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const progress = Math.min(
        1,
        Math.max(0, window.scrollY / scrollRange)
      );

      moon.style.setProperty("--moon-y", `${-20 + progress * 220}px`);
      moon.style.setProperty("--moon-x", `${progress * -70}px`);
      moon.style.setProperty("--moon-rotate", `${progress * 155 - 8}deg`);
      moon.style.setProperty("--moon-scale", `${1 + progress * 0.16}`);
      moon.style.setProperty("--moon-opacity", `${0.48 + progress * 0.14}`);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateMoon);
    };

    updateMoon();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className="aurora-bg" aria-hidden="true" />
      <div ref={moonRef} className="blood-moon" aria-hidden="true">
        <div className="blood-moon__orbit">
          <span className="blood-moon__satellite" />
        </div>
        <div className="blood-moon__sphere">
          <span className="blood-moon__crater blood-moon__crater--one" />
          <span className="blood-moon__crater blood-moon__crater--two" />
          <span className="blood-moon__crater blood-moon__crater--three" />
          <span className="blood-moon__crater blood-moon__crater--four" />
          <span className="blood-moon__shade" />
        </div>
      </div>
    </>
  );
}
