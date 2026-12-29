import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function WanderingCat() {
  const [position, setPosition] = useState({ x: 24, y: 24 });
  const [facing, setFacing] = useState<"left" | "right">("right");
  const [pounce, setPounce] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const wander = () => {
      const padding = 60;
      const x = padding + Math.random() * Math.max(0, window.innerWidth - padding * 2);
      const y =
        90 +
        Math.random() *
          Math.max(0, window.innerHeight - 170);
      setPosition((current) => {
        setFacing(x > current.x ? "right" : "left");
        return { x, y };
      });
    };

    wander();
    const timer = window.setInterval(wander, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const handlePounce = () => {
    setPounce((value) => value + 1);
    setPosition((current) => ({
      x: Math.max(18, Math.min(window.innerWidth - 78, current.x + (facing === "right" ? -40 : 40))),
      y: Math.max(88, Math.min(window.innerHeight - 78, current.y - 28)),
    }));
  };

  return (
    <motion.button
      type="button"
      aria-label="Play with the wandering cat"
      title="Click to make the cat pounce"
      onClick={handlePounce}
      initial={false}
      animate={{
        left: position.x,
        top: position.y,
        scale: pounce ? [1, 1.12, 0.92, 1] : 1,
        rotate: pounce ? [0, -5, 5, 0] : 0,
      }}
      transition={{
        left: { duration: 4.8, ease: [0.45, 0, 0.55, 1] },
        top: { duration: 4.8, ease: [0.45, 0, 0.55, 1] },
        scale: { duration: 0.45 },
        rotate: { duration: 0.45 },
      }}
      className="fixed z-[70] h-14 w-14 select-none rounded-full border border-white/10 bg-void/70 shadow-[0_8px_30px_rgba(139,123,255,0.22)] backdrop-blur-md"
      style={{ transformOrigin: "center" }}
    >
      <svg
        viewBox="0 0 64 64"
        className="h-full w-full"
        style={{ transform: facing === "left" ? "scaleX(-1)" : undefined }}
        aria-hidden="true"
      >
        <path
          d="M15 25 10 12l14 8h16l14-8-5 13c4 5 5 12 2 18-4 8-13 12-19 12S17 51 13 43c-3-6-2-13 2-18Z"
          fill="#24263f"
          stroke="#b9b4e8"
          strokeWidth="2"
        />
        <path d="M13 42c-8-1-10 7-4 10 4 2 8-1 8-5" fill="none" stroke="#b9b4e8" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="32" cy="39" rx="15" ry="12" fill="#3a3c61" />
        <path d="M24 35h1M39 35h1" stroke="#3fe2e0" strokeWidth="4" strokeLinecap="round" />
        <path d="m32 40-3 2h6l-3-2Z" fill="#ff9cd5" />
        <path d="M32 42c0 3-2 5-5 5M32 42c0 3 2 5 5 5" fill="none" stroke="#b9b4e8" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M21 44 8 41M21 48l-13 3M43 44l13-3M43 48l13 3" stroke="#b9b4e8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </motion.button>
  );
}
