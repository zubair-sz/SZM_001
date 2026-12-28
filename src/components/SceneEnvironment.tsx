import { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Procedurally generated studio-style environment map for realistic
 * reflections/lighting on metallic & clearcoat materials — generated
 * entirely on-device with no network fetch, so it never depends on an
 * external CDN being reachable.
 */
export function SceneEnvironment({ intensity = 1 }: { intensity?: number }) {
  const { gl, scene } = useThree();

  const envMap = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const renderTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    pmrem.dispose();
    return renderTarget.texture;
  }, [gl]);

  useMemo(() => {
    scene.environment = envMap;
    scene.environmentIntensity = intensity;
    return null;
  }, [scene, envMap, intensity]);

  return null;
}
