import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import type { DeviceTier } from "../hooks/useDeviceCapability";
import { SceneErrorBoundary } from "./SceneErrorBoundary";

/**
 * A clean, understated perspective grid fading into the fog — gives the
 * hero a sense of depth and "futuristic tech" atmosphere without putting
 * any solid shape in front of the headline.
 */
function GridFloor() {
  const grid = useRef<THREE.GridHelper>(null);

  useFrame((_, delta) => {
    if (grid.current) {
      // very slow drift, barely perceptible, just keeps the scene alive
      grid.current.position.z = (grid.current.position.z + delta * 0.15) % 2;
    }
  });

  return (
    <gridHelper
      ref={grid}
      args={[60, 48, "#ff4258", "#262626"]}
      position={[0, -2.6, 0]}
    />
  );
}

function AmbientParticles({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <Sparkles
      count={count}
      scale={[14, 7, 10]}
      size={1.4}
      speed={0.15}
      opacity={0.45}
      color="#eeeae4"
      position={[0, 1, -1]}
    />
  );
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.38} />
      <directionalLight position={[-3, 5, 4]} intensity={0.72} color="#fff1e8" />
      <pointLight position={[-4, 3, 2]} intensity={0.72} color="#ff4258" />
      <pointLight position={[4, -1, -2]} intensity={0.28} color="#eeeae4" />
    </>
  );
}

function SceneContents({ tier }: { tier: DeviceTier }) {
  const particleCount = tier === "high" ? 140 : tier === "medium" ? 60 : 0;

  return (
    <>
      <SceneLights />
      <GridFloor />
      <AmbientParticles count={particleCount} />
    </>
  );
}

export function HeroScene({ tier }: { tier: DeviceTier }) {
  const dpr = useMemo((): [number, number] => {
    if (tier === "high") return [1, 1.5];
    if (tier === "medium") return [1, 1.25];
    return [1, 1];
  }, [tier]);

  if (tier === "low") {
    // No canvas at all on low-end devices / reduced motion — the
    // AuroraBackground behind the page already provides the ambience.
    return null;
  }

  return (
    <SceneErrorBoundary>
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0.8, 8], fov: 42 }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      >
        <fog attach="fog" args={["#090909", 7, 17]} />
        <Suspense fallback={null}>
          <SceneContents tier={tier} />
          {tier === "high" && (
            <EffectComposer multisampling={0}>
              <Bloom
                intensity={0.25}
                luminanceThreshold={0.4}
                luminanceSmoothing={0.4}
                mipmapBlur
              />
              <Vignette eskil={false} offset={0.25} darkness={0.85} />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  );
}

export default HeroScene;
