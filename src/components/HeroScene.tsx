import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshTransmissionMaterial,
  ContactShadows,
  Sparkles,
} from "@react-three/drei";
import { EffectComposer, Bloom, DepthOfField, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import type { DeviceTier } from "../hooks/useDeviceCapability";
import { SceneEnvironment } from "./SceneEnvironment";
import { SceneErrorBoundary } from "./SceneErrorBoundary";

function FloatingMonolith() {
  const group = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.15;

    const targetX = mouse.current.y * 0.2;
    const targetZ = mouse.current.x * 0.2;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      targetX,
      0.03
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      targetZ,
      0.03
    );

    const px = (state.pointer.x * state.viewport.width) / 2;
    const py = (state.pointer.y * state.viewport.height) / 2;
    mouse.current.x = px;
    mouse.current.y = py;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.8}>
      <group ref={group} position={[0, 0.5, -1.2]}>
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[0.85, 2]} />
          <meshPhysicalMaterial
            color="#9aa0aa"
            metalness={1}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={1}
            envMapIntensity={1.6}
          />
        </mesh>
        <mesh scale={1.5}>
          <icosahedronGeometry args={[0.85, 1]} />
          <MeshTransmissionMaterial
            thickness={0.4}
            roughness={0.05}
            transmission={1}
            ior={1.2}
            chromaticAberration={0.02}
            backside
            color="#4fa8ff"
          />
        </mesh>
      </group>
    </Float>
  );
}

function VolumetricBeam() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.z += delta * 0.05;
    }
  });
  return (
    <mesh ref={mesh} position={[1.4, 5.5, -3.5]} rotation={[0, 0, 0.12]}>
      <coneGeometry args={[1.1, 7, 32, 1, true]} />
      <meshBasicMaterial
        color="#4fa8ff"
        transparent
        opacity={0.05}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <spotLight
        position={[4, 6, 4]}
        angle={0.3}
        penumbra={1}
        intensity={1.4}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-4, 2, -2]} intensity={1.2} color="#4fa8ff" />
      <pointLight position={[0, -2, 3]} intensity={0.4} color="#ffffff" />
    </>
  );
}

function SceneContents({ tier }: { tier: DeviceTier }) {
  const particleCount = tier === "high" ? 180 : tier === "medium" ? 80 : 0;

  return (
    <>
      <SceneLights />
      <FloatingMonolith />
      {tier !== "low" && <VolumetricBeam />}
      {particleCount > 0 && (
        <Sparkles
          count={particleCount}
          scale={[8, 6, 8]}
          size={1.5}
          speed={0.2}
          opacity={0.5}
          color="#c7cbd1"
        />
      )}
      <ContactShadows
        position={[0, -1.6, 0]}
        opacity={0.6}
        scale={10}
        blur={2.4}
        far={3}
        resolution={tier === "high" ? 1024 : 512}
        color="#000000"
      />
      {tier !== "low" ? <SceneEnvironment intensity={0.8} /> : null}
    </>
  );
}

export function HeroScene({ tier }: { tier: DeviceTier }) {
  const dpr = useMemo((): [number, number] => {
    if (tier === "high") return [1, 2];
    if (tier === "medium") return [1, 1.5];
    return [1, 1];
  }, [tier]);

  if (tier === "low") {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-56 h-56 rounded-[2rem] opacity-60"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(79,168,255,0.25), transparent 60%), linear-gradient(135deg, #2a2d33, #0e1013)",
            filter: "blur(0.5px)",
          }}
        />
      </div>
    );
  }

  return (
    <SceneErrorBoundary>
      <Canvas
        shadows
        dpr={dpr}
        camera={{ position: [0, 0.6, 7.5], fov: 32 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#07080a"]} />
        <fog attach="fog" args={["#07080a", 9, 19]} />
        <Suspense fallback={null}>
          <SceneContents tier={tier} />
          {tier === "high" && (
            <EffectComposer multisampling={0}>
              <Bloom
                intensity={0.3}
                luminanceThreshold={0.78}
                luminanceSmoothing={0.3}
                mipmapBlur
              />
              <DepthOfField focusDistance={0.015} focalLength={0.03} bokehScale={2} />
              <Vignette eskil={false} offset={0.2} darkness={0.9} />
            </EffectComposer>
          )}
          {tier === "medium" && (
            <EffectComposer multisampling={0}>
              <Bloom intensity={0.35} luminanceThreshold={0.65} mipmapBlur />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  );
}
