import { Suspense, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SceneErrorBoundary } from "./SceneErrorBoundary";

function CatModel({ pounce }: { pounce: number }) {
  const catRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const pounceStart = useRef(performance.now());

  useEffect(() => {
    pounceStart.current = performance.now();
  }, [pounce]);

  useFrame(({ clock }) => {
    if (!catRef.current) return;
    const elapsed = (clock.elapsedTime * 1000 - pounceStart.current) / 1000;
    const isPouncing = pounce > 0 && elapsed >= 0 && elapsed < 0.6;

    catRef.current.position.y =
      isPouncing ? Math.sin((elapsed / 0.6) * Math.PI) * 0.28 : Math.sin(clock.elapsedTime * 2) * 0.025;
    catRef.current.rotation.z = isPouncing ? Math.sin(clock.elapsedTime * 18) * 0.06 : 0;

    if (tailRef.current) {
      tailRef.current.rotation.z = Math.sin(clock.elapsedTime * 2.4) * 0.42;
    }
    if (leftLegRef.current) {
      leftLegRef.current.rotation.x = isPouncing ? -0.8 : Math.sin(clock.elapsedTime * 3) * 0.08;
    }
    if (rightLegRef.current) {
      rightLegRef.current.rotation.x = isPouncing ? -0.8 : -Math.sin(clock.elapsedTime * 3) * 0.08;
    }
  });

  return (
    <group ref={catRef} position={[0, -0.1, 0]} rotation={[0.05, -0.18, 0]}>
      <mesh position={[0, -0.05, 0]} scale={[0.72, 0.62, 0.82]} castShadow>
        <sphereGeometry args={[0.72, 24, 18]} />
        <meshStandardMaterial color="#353859" roughness={0.72} metalness={0.05} />
      </mesh>

      <mesh position={[0, 0.82, 0.02]} scale={[0.78, 0.68, 0.72]} castShadow>
        <sphereGeometry args={[0.72, 24, 18]} />
        <meshStandardMaterial color="#454868" roughness={0.68} />
      </mesh>

      <mesh position={[-0.42, 1.34, 0.02]} rotation={[0, 0, -0.18]} castShadow>
        <coneGeometry args={[0.28, 0.55, 16]} />
        <meshStandardMaterial color="#454868" roughness={0.7} />
      </mesh>
      <mesh position={[0.42, 1.34, 0.02]} rotation={[0, 0, 0.18]} castShadow>
        <coneGeometry args={[0.28, 0.55, 16]} />
        <meshStandardMaterial color="#454868" roughness={0.7} />
      </mesh>

      <mesh position={[-0.38, 1.34, 0.13]} rotation={[0, 0, -0.18]}>
        <coneGeometry args={[0.13, 0.28, 12]} />
        <meshStandardMaterial color="#d48ab8" roughness={0.8} />
      </mesh>
      <mesh position={[0.38, 1.34, 0.13]} rotation={[0, 0, 0.18]}>
        <coneGeometry args={[0.13, 0.28, 12]} />
        <meshStandardMaterial color="#d48ab8" roughness={0.8} />
      </mesh>

      <mesh position={[-0.24, 0.86, 0.52]} scale={[1.15, 0.55, 0.35]}>
        <sphereGeometry args={[0.13, 16, 12]} />
        <meshStandardMaterial color="#83eee8" emissive="#3fe2e0" emissiveIntensity={0.75} />
      </mesh>
      <mesh position={[0.24, 0.86, 0.52]} scale={[1.15, 0.55, 0.35]}>
        <sphereGeometry args={[0.13, 16, 12]} />
        <meshStandardMaterial color="#83eee8" emissive="#3fe2e0" emissiveIntensity={0.75} />
      </mesh>

      <mesh position={[0, 0.62, 0.62]} scale={[0.72, 0.5, 0.55]}>
        <sphereGeometry args={[0.09, 12, 8]} />
        <meshStandardMaterial color="#ff9cd5" roughness={0.6} />
      </mesh>

      {[-0.35, 0.35].map((x) => (
        <mesh
          key={x}
          ref={x < 0 ? leftLegRef : rightLegRef}
          position={[x, -0.62, 0.3]}
          rotation={[0, 0, 0]}
          castShadow
        >
          <capsuleGeometry args={[0.16, 0.34, 6, 10]} />
          <meshStandardMaterial color="#353859" roughness={0.75} />
        </mesh>
      ))}

      <mesh
        ref={tailRef}
        position={[0.7, -0.15, -0.15]}
        rotation={[0.2, 0.3, -0.45]}
        castShadow
      >
        <torusGeometry args={[0.44, 0.11, 10, 24, Math.PI * 1.45]} />
        <meshStandardMaterial color="#353859" roughness={0.72} />
      </mesh>
    </group>
  );
}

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
    <motion.div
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
      className="fixed z-[70] h-20 w-20 select-none"
      style={{ transformOrigin: "center" }}
    >
      <button
        type="button"
        aria-label="Play with the wandering cat"
        title="Click to make the cat pounce"
        onClick={handlePounce}
        className="h-full w-full cursor-pointer rounded-full border border-white/10 bg-void/45 shadow-[0_8px_30px_rgba(139,123,255,0.22)] backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
        style={{ transform: facing === "left" ? "scaleX(-1)" : undefined }}
      >
        <SceneErrorBoundary fallback={<div className="h-full w-full" />}>
          <Canvas
            camera={{ position: [0, 0.3, 4], fov: 38 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true }}
          >
            <ambientLight intensity={1.1} />
            <directionalLight position={[3, 5, 4]} intensity={2} color="#d9d6ff" />
            <pointLight position={[-2, 1, 3]} intensity={1.4} color="#3fe2e0" />
            <Suspense fallback={null}>
              <CatModel pounce={pounce} />
            </Suspense>
          </Canvas>
        </SceneErrorBoundary>
      </button>
    </motion.div>
  );
}
