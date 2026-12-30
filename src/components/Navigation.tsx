import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, profile } from "../data/content";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const markRef = useRef<HTMLButtonElement>(null);
  const [burst, setBurst] = useState<{ x: number; y: number } | null>(null);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -55%", threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleMarkTap = () => {
    const rect = markRef.current?.getBoundingClientRect();
    setBurst({
      x: rect ? rect.left + rect.width / 2 : window.innerWidth / 2,
      y: rect ? rect.top + rect.height / 2 : 48,
    });
    setPressed(true);
    window.setTimeout(() => setPressed(false), 180);
    window.setTimeout(() => setBurst(null), 900);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div
        className={`mx-auto max-w-6xl px-6 flex items-center justify-between rounded-full transition-all duration-500 ${
          scrolled ? "glass-panel py-2.5 px-6 mx-4 md:mx-auto" : ""
        }`}
      >
        <button
          ref={markRef}
          type="button"
          onClick={() => {
            handleMarkTap();
            handleNavClick("#hero");
          }}
          className="group flex items-center gap-3 font-display text-sm tracking-[0.15em] uppercase text-silver"
        >
          <span className={`blood-nav-mark grid h-9 w-9 place-items-center border border-electric/40 bg-electric/10 text-xs font-semibold tracking-normal text-electric ${pressed ? "blood-nav-mark--pressed" : ""}`}>
            MZ
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className={`relative text-xs tracking-[0.15em] uppercase transition-colors duration-300 ${
                activeSection === link.href.slice(1)
                  ? "text-electric"
                  : "text-silver-dim hover:text-electric"
              }`}
            >
              {link.label}
              {activeSection === link.href.slice(1) && (
                <motion.span
                  layoutId="active-navigation"
                  className="absolute -bottom-2 left-1/2 h-px w-5 -translate-x-1/2 bg-electric"
                />
              )}
            </a>
          ))}
        </nav>

        <button
          className="md:hidden text-silver"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <div className="w-6 flex flex-col gap-1.5">
            <motion.span
              className="h-px bg-current block"
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }}
            />
            <motion.span
              className="h-px bg-current block"
              animate={{ opacity: menuOpen ? 0 : 1 }}
            />
            <motion.span
              className="h-px bg-current block"
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }}
            />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mx-4 mt-3 glass-panel rounded-3xl p-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`text-sm tracking-[0.1em] uppercase transition-colors ${
                  activeSection === link.href.slice(1)
                    ? "text-electric"
                    : "text-silver-dim hover:text-electric"
                }`}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      {burst && (
        <div className="blood-nav-burst" aria-hidden="true">
          <span
            className="blood-nav-burst__ring"
            style={{ left: burst.x, top: burst.y } as CSSProperties}
          />
          {Array.from({ length: 10 }, (_, index) => (
            <span
              key={index}
              className="blood-nav-burst__particle"
              style={
                {
                  left: burst.x,
                  top: burst.y,
                  "--angle": `${index * 36}deg`,
                  "--delay": `${index * 18}ms`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      )}
    </header>
  );
}
