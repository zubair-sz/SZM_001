import { useState } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Experience } from "./sections/Experience";
import { Contact } from "./sections/Contact";
import { SmoothScrollProvider } from "./lib/smoothScroll";
import { useDeviceCapability } from "./hooks/useDeviceCapability";

function App() {
  const [loading, setLoading] = useState(true);
  const tier = useDeviceCapability();

  return (
    <SmoothScrollProvider>
      <LoadingScreen onComplete={() => setLoading(false)} />
      {loading ? null : (
        <>
      <div
        className="noise-overlay"
        style={{ visibility: "visible" }}
      />
      <div
        style={{
          opacity: 1,
        }}
      >
        <Navigation />
        <main>
          <Hero tier={tier} />
          <About tier={tier} />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer tier={tier} />
      </div>
        </>
      )}
    </SmoothScrollProvider>
  );
}

export default App;
