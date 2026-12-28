import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import type { DeviceTier } from "../hooks/useDeviceCapability";
import { SceneEnvironment } from "./SceneEnvironment";
import { SceneErrorBoundary } from "./SceneErrorBoundary";

function TwistedForm() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.12;
      mesh.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={1}>
      <mesh ref={mesh}>
        <torusKnotGeometry args={[1, 0.32, 180, 24]} />
        <MeshDistortMaterial
          color="#9aa0aa"
          metalness={0.9}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          distort={0.15}
          speed={1.2}
          envMapIntensity={1.4}
        />
      </mesh>
    </Float>
  );
}

export function AboutVisual({ tier }: { tier: DeviceTier }) {
  if (tier === "low") {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div
          className="w-40 h-40 rounded-full opacity-50"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, rgba(79,168,255,0.3), transparent 65%), linear-gradient(135deg, #2a2d33, #0e1013)",
          }}
        />
      </div>
    );
  }

  return (
    <SceneErrorBoundary>
      <Canvas
        dpr={tier === "high" ? [1, 2] : [1, 1.3]}
        camera={{ position: [0, 0, 4.2], fov: 40 }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={0.3} />
        <spotLight position={[3, 4, 3]} intensity={1.8} angle={0.4} penumbra={1} />
        <pointLight position={[-3, -1, -2]} intensity={0.8} color="#4fa8ff" />
        <Suspense fallback={null}>
          <TwistedForm />
          <SceneEnvironment intensity={0.7} />
        </Suspense>
      </Canvas>
    </SceneErrorBoundary>
  );
}
