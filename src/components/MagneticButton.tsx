import { useRef, type ReactNode, type MouseEvent, type ElementType } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type MagneticButtonProps = {
  children: ReactNode;
  as?: ElementType;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline";
  className?: string;
  target?: "_blank";
  rel?: string;
  "aria-label"?: string;
};

export function MagneticButton({
  children,
  as = "button",
  href,
  onClick,
  variant = "solid",
  className = "",
  target,
  rel,
  "aria-label": ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.2 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * 0.35);
    y.set(relY * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Component = motion.create(as as ElementType);

  const baseClasses =
    variant === "solid"
      ? "btn-gradient text-white shadow-[0_8px_30px_rgba(139,123,255,0.35)] hover:shadow-[0_8px_40px_rgba(63,226,224,0.4)] hover:brightness-110"
      : "glass-panel text-silver hover:border-electric/50";

  return (
    <Component
      ref={ref}
      href={as === "a" ? href : undefined}
      target={as === "a" ? target : undefined}
      rel={as === "a" ? rel : undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`btn-magnetic inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 ${baseClasses} ${className}`}
    >
      {children}
    </Component>
  );
}
