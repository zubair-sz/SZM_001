import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SceneErrorBoundary } from "./SceneErrorBoundary";

function SpinningRing() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.3;
      mesh.current.rotation.y += delta * 0.4;
    }
  });
  return (
    <mesh ref={mesh}>
      <torusGeometry args={[0.8, 0.08, 24, 100]} />
      <meshStandardMaterial
        color="#9aa0aa"
        metalness={1}
        roughness={0.25}
        emissive="#8b7bff"
        emissiveIntensity={0.15}
      />
    </mesh>
  );
}

export function FooterOrb() {
  return (
    <div className="w-20 h-20">
      <SceneErrorBoundary fallback={<div className="w-20 h-20" />}>
        <Canvas camera={{ position: [0, 0, 3], fov: 45 }} dpr={[1, 1.5]}>
          <ambientLight intensity={0.4} />
          <pointLight position={[2, 2, 2]} intensity={1.2} />
          <Suspense fallback={null}>
            <SpinningRing />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}

export default FooterOrb;
