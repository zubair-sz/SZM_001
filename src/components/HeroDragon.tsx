import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type Point3 = { x: number; y: number; z: number };

function cylinderBetween(
  start: THREE.Vector3,
  end: THREE.Vector3,
  radius: number,
  material: THREE.Material
) {
  const direction = end.clone().sub(start);
  const geometry = new THREE.CylinderGeometry(radius * 0.72, radius, direction.length(), 8, 1);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(start.clone().add(end).multiplyScalar(0.5));
  mesh.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.clone().normalize()
  );
  return mesh;
}

function BoneLink({
  start,
  end,
  radius,
  material,
}: {
  start: [number, number, number];
  end: [number, number, number];
  radius: number;
  material: THREE.Material;
}) {
  const mesh = useMemo(
    () =>
      cylinderBetween(
        new THREE.Vector3(...start),
        new THREE.Vector3(...end),
        radius,
        material
      ),
    [start, end, radius, material]
  );
  return <primitive object={mesh} />;
}

function ScaleArmor() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const matrices = useMemo(() => {
    const items: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();
    for (let row = 0; row < 5; row += 1) {
      for (let column = 0; column < 8; column += 1) {
        const x = -1.25 + column * 0.34;
        const y = (row - 2) * 0.13;
        const angle = (column * 0.13 + row * 0.21) * Math.PI;
        dummy.position.set(x, y, 0.48 - Math.abs(row - 2) * 0.035);
        dummy.scale.set(0.19, 0.12, 0.06);
        dummy.rotation.set(angle, angle * 0.2, angle);
        dummy.updateMatrix();
        items.push(dummy.matrix.clone());
      }
    }
    return items;
  }, []);

  useEffect(() => {
    if (meshRef.current) {
      matrices.forEach((matrix, index) => meshRef.current?.setMatrixAt(index, matrix));
      if (meshRef.current) meshRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [matrices]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, matrices.length]} castShadow>
      <coneGeometry args={[0.18, 0.28, 5]} />
      <meshStandardMaterial color="#3d171d" roughness={0.72} metalness={0.12} />
    </instancedMesh>
  );
}

function Wing({
  side,
  wingRef,
}: {
  side: 1 | -1;
  wingRef: RefObject<THREE.Group | null>;
}) {
  const membraneRef = useRef<THREE.Mesh>(null);
  const boneMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: "#8b8175",
      roughness: 0.38,
      metalness: 0.22,
    }),
    []
  );
  const membraneMaterial = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: "#260912",
      emissive: "#3a0710",
      emissiveIntensity: 0.34,
      roughness: 0.58,
      metalness: 0.08,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88,
      sheen: 0.35,
      sheenColor: new THREE.Color("#a82a3d"),
    }),
    []
  );

  const geometry = useMemo(() => {
    const points = [
      new THREE.Vector3(0.15, 0.18, 0),
      new THREE.Vector3(1.05, 1.25, 0),
      new THREE.Vector3(2.15, 2.05, 0),
      new THREE.Vector3(3.25, 1.68, 0),
      new THREE.Vector3(3.82, 0.72, 0),
      new THREE.Vector3(2.72, 0.18, 0),
      new THREE.Vector3(1.38, -0.05, 0),
    ];
    const triangles = [
      [0, 1, 6],
      [1, 2, 6],
      [2, 5, 6],
      [2, 3, 5],
      [3, 4, 5],
    ];
    const positions: number[] = [];
    triangles.forEach((triangle) => {
      triangle.forEach((index) => {
        const point = points[index];
        positions.push(point.x * side, point.y, point.z);
      });
    });
    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    result.computeVertexNormals();
    return result;
  }, [side]);

  useFrame(({ clock }) => {
    const membrane = membraneRef.current;
    if (!membrane) return;
    const phase = clock.elapsedTime * 2.15;
    const position = geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < position.count; i += 1) {
      const x = position.getX(i);
      const y = position.getY(i);
      const flex = Math.sin(phase + Math.abs(x) * 0.5) * 0.06 * (side < 0 ? -1 : 1);
      position.setZ(i, Math.sin(y * 2.2 + phase) * 0.08 + flex);
    }
    position.needsUpdate = true;
    geometry.computeVertexNormals();
  });

  return (
    <group ref={wingRef} position={[0.15, 0.42, side * 0.08]}>
      <mesh ref={membraneRef} geometry={geometry} material={membraneMaterial} renderOrder={2} castShadow />
      <BoneLink
        start={[0.12, 0.18, 0]}
        end={[1.05, 1.25, 0]}
        radius={0.075}
        material={boneMaterial}
      />
      <BoneLink
        start={[1.05, 1.25, 0]}
        end={[2.15, 2.05, 0]}
        radius={0.06}
        material={boneMaterial}
      />
      <BoneLink
        start={[2.15, 2.05, 0]}
        end={[3.25, 1.68, 0]}
        radius={0.048}
        material={boneMaterial}
      />
      <BoneLink
        start={[3.25, 1.68, 0]}
        end={[3.82, 0.72, 0]}
        radius={0.038}
        material={boneMaterial}
      />
    </group>
  );
}

export function HeroDragon() {
  const dragonRef = useRef<THREE.Group>(null);
  const wingLeftRef = useRef<THREE.Group>(null);
  const wingRightRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Group>(null);
  const neckRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const position = useRef(new THREE.Vector3(-5.8, 1.4, -1));
  const target = useRef(new THREE.Vector3(-4.8, 1.8, -1));
  const velocity = useRef(new THREE.Vector3());
  const previousTarget = useRef(new THREE.Vector3());
  const waypointTime = useRef(0);
  const { viewport } = useThree();

  const boneMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: "#c9c1b3",
      roughness: 0.46,
      metalness: 0.18,
    }),
    []
  );
  const skinMaterial = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: "#171116",
      roughness: 0.68,
      metalness: 0.12,
      clearcoat: 0.16,
      clearcoatRoughness: 0.72,
      sheen: 0.28,
      sheenColor: new THREE.Color("#9b2638"),
    }),
    []
  );
  const boneDarkMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({
      color: "#746d63",
      roughness: 0.52,
      metalness: 0.12,
    }),
    []
  );

  useFrame(({ clock }, rawDelta) => {
    const dragon = dragonRef.current;
    if (!dragon) return;

    const delta = Math.min(rawDelta, 0.032);
    const elapsed = clock.elapsedTime;
    const localTime = elapsed % 40;
    const sitting = localTime >= 30;
    const landing = localTime >= 28.2 && localTime < 30;
    const leaving = localTime < 1.8 && elapsed > 1.8;

    if (!sitting) {
      if (elapsed - waypointTime.current > 3.2 + Math.random() * 1.8) {
        previousTarget.current.copy(target.current);
        target.current.set(
          THREE.MathUtils.clamp((Math.random() - 0.5) * viewport.width * 0.92, -5.8, 5.8),
          THREE.MathUtils.clamp(0.4 + Math.random() * viewport.height * 0.58, -0.6, 4.1),
          -1.2 - Math.random() * 1.8
        );
        waypointTime.current = elapsed;
      }
      if (leaving) target.current.x = -viewport.width * 0.7;
    } else {
      target.current.set(0.05, 1.82, -0.25);
    }

    const desiredVelocity = target.current.clone().sub(position.current).multiplyScalar(sitting ? 1.2 : 0.7);
    velocity.current.lerp(desiredVelocity, 1 - Math.exp(-delta * 2.6));
    position.current.addScaledVector(velocity.current, delta);

    const glide = Math.sin(elapsed * 0.42) > 0.82;
    const wingPhase = elapsed * (sitting ? 0.9 : 2.28);
    let flap = Math.sin(wingPhase);
    if (!sitting && flap > 0) flap *= 1.18;
    if (glide && !sitting) flap *= 0.28;

    const banking = THREE.MathUtils.clamp(velocity.current.x * 0.09, -0.28, 0.28);
    const pitch = THREE.MathUtils.clamp(velocity.current.y * 0.1, -0.16, 0.16);
    const bob = sitting ? Math.sin(elapsed * 1.1) * 0.035 : Math.sin(elapsed * 2.28) * 0.09;

    dragon.position.copy(position.current);
    dragon.position.y += bob;
    dragon.rotation.z = THREE.MathUtils.lerp(dragon.rotation.z, -banking, 1 - Math.exp(-delta * 4));
    dragon.rotation.x = THREE.MathUtils.lerp(dragon.rotation.x, pitch, 1 - Math.exp(-delta * 4));
    dragon.rotation.y = THREE.MathUtils.lerp(
      dragon.rotation.y,
      velocity.current.x > 0 ? -0.12 : 0.12,
      1 - Math.exp(-delta * 3)
    );

    if (wingLeftRef.current) {
      wingLeftRef.current.rotation.z = sitting ? -0.42 : flap * 0.62 - 0.12;
      wingLeftRef.current.rotation.y = sitting ? 0.12 : Math.sin(elapsed * 1.7) * 0.08;
    }
    if (wingRightRef.current) {
      wingRightRef.current.rotation.z = sitting ? 0.42 : -flap * 0.62 + 0.12;
      wingRightRef.current.rotation.y = sitting ? -0.12 : -Math.sin(elapsed * 1.7) * 0.08;
    }
    if (tailRef.current) {
      tailRef.current.rotation.z =
        Math.sin(elapsed * 1.18) * 0.12 +
        THREE.MathUtils.clamp(velocity.current.x * 0.015, -0.18, 0.18);
    }
    if (neckRef.current) {
      neckRef.current.rotation.z =
        Math.sin(elapsed * 1.05) * 0.035 +
        THREE.MathUtils.clamp(velocity.current.y * 0.04, -0.08, 0.08);
    }
    if (headRef.current) {
      headRef.current.rotation.z = Math.sin(elapsed * 0.82) * 0.025;
      headRef.current.rotation.y = THREE.MathUtils.clamp(velocity.current.x * 0.025, -0.12, 0.12);
    }

    const fadeStart = sitting ? 0 : -viewport.width * 0.55;
    dragon.visible = sitting || Math.abs(dragon.position.x) < viewport.width * 0.72;
    dragon.scale.setScalar(sitting ? 0.58 : 0.62 + THREE.MathUtils.clamp(Math.abs(dragon.position.z) * 0.08, 0, 0.18));
  });

  const tailSegments = [
    [-1.7, 0.1, 0], [-2.35, 0.22, 0.02], [-3.05, 0.38, 0.05],
    [-3.72, 0.58, 0.08], [-4.32, 0.82, 0.1],
  ];

  return (
    <group ref={dragonRef}>
      <group scale={[1.15, 0.72, 1]}>
        <mesh castShadow receiveShadow material={skinMaterial}>
          <sphereGeometry args={[1.15, 28, 18]} />
        </mesh>
        <ScaleArmor />
      </group>

      <mesh position={[0.95, 0.28, 0]} rotation={[0, 0, -0.18]} castShadow material={skinMaterial}>
        <cylinderGeometry args={[0.26, 0.48, 1.25, 12]} />
      </mesh>
      <group ref={neckRef} position={[1.42, 0.52, 0]} rotation={[0, 0, -0.12]}>
        {[0, 0.34, 0.68, 1.02].map((x, index) => (
          <mesh key={x} position={[x, index * 0.03, 0]} rotation={[0, 0, 0.2]} castShadow material={boneDarkMaterial}>
            <sphereGeometry args={[0.23 - index * 0.018, 10, 8]} />
          </mesh>
        ))}
      </group>

      <group ref={headRef} position={[2.58, 1.02, 0]}>
        <mesh castShadow material={skinMaterial}>
          <boxGeometry args={[0.95, 0.48, 0.58, 6, 4, 4]} />
        </mesh>
        <mesh position={[0.56, -0.18, 0]} castShadow material={boneDarkMaterial}>
          <boxGeometry args={[0.55, 0.16, 0.5, 4, 2, 2]} />
        </mesh>
        {[-0.15, 0.15].map((z) => (
          <mesh key={z} position={[0.18, 0.14, z]} castShadow>
            <sphereGeometry args={[0.055, 12, 8]} />
            <meshStandardMaterial color="#ff4258" emissive="#ff4258" emissiveIntensity={2.4} />
          </mesh>
        ))}
        {[-0.42, -0.18, 0.18, 0.42].map((z) => (
          <mesh key={z} position={[0.82, -0.08, z]} rotation={[0, 0, Math.PI / 2]} castShadow material={boneMaterial}>
            <coneGeometry args={[0.045, 0.22, 5]} />
          </mesh>
        ))}
        {[-0.2, 0.2].map((z) => (
          <mesh key={z} position={[-0.18, 0.42, z]} rotation={[0.2, 0, -0.18]} castShadow material={boneMaterial}>
            <coneGeometry args={[0.09, 0.72, 7]} />
          </mesh>
        ))}
      </group>

      <Wing side={1} wingRef={wingLeftRef} />
      <Wing side={-1} wingRef={wingRightRef} />

      <group ref={tailRef}>
        {tailSegments.map(([x, y, z], index) => (
          <mesh
            key={index}
            position={[x, y, z]}
            rotation={[0, 0, index * 0.025]}
            castShadow
            material={index % 2 ? boneDarkMaterial : boneMaterial}
          >
            <cylinderGeometry args={[0.22 - index * 0.035, 0.28 - index * 0.035, 0.72, 9]} />
          </mesh>
        ))}
      </group>

      <pointLight position={[1.4, 1.1, 1]} intensity={1.4} distance={5} color="#ff4258" />
    </group>
  );
}
