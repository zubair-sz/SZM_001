import { useState } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { AuroraBackground } from "./components/AuroraBackground";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Experience } from "./sections/Experience";
import { Contact } from "./sections/Contact";
import { SmoothScrollProvider } from "./lib/smoothScroll";
import { useDeviceCapability } from "./hooks/useDeviceCapability";
import { WanderingCat } from "./components/WanderingCat";

function App() {
  const [loading, setLoading] = useState(true);
  const tier = useDeviceCapability();

  return (
    <SmoothScrollProvider>
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-electric px-4 py-2 text-sm font-medium text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <LoadingScreen onComplete={() => setLoading(false)} />
      <AuroraBackground />
      <WanderingCat />
      <div
        className="noise-overlay"
        style={{ visibility: loading ? "hidden" : "visible" }}
      />
      <div
        className="relative z-10"
        style={{
          opacity: loading ? 0 : 1,
          transition: "opacity 0.6s ease",
        }}
      >
        <Navigation />
        <main id="main-content">
          <Hero tier={tier} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer tier={tier} />
      </div>
    </SmoothScrollProvider>
  );
}

export default App;
