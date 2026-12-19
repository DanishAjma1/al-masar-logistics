"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF, ContactShadows, Center } from "@react-three/drei";
import * as THREE from "three";

interface FleetModelProps {
  progressRef: React.MutableRefObject<number>;
}

function FleetModel({ progressRef }: FleetModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const gltf = useGLTF("/models/fleet-truck.glb");
  // Re-skin the stock model: strip the foreign dairy logo texture so the truck
  // reads as a clean, unbranded white reefer that fits the Al-Masar palette.
  const scene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    clone.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
      if (mat.name === "truck" && mat.map) {
        mat.map = null;
        mat.color = new THREE.Color("#F8FAFC");
        mat.roughness = 0.35;
        mat.metalness = 0.1;
        mat.needsUpdate = true;
      } else if (mat.name === "wheels") {
        mat.map = null;
        mat.color = new THREE.Color("#1E293B");
        mat.roughness = 0.85;
        mat.needsUpdate = true;
      }
      mesh.material = mat;
    });
    return clone;
  }, [gltf.scene]);

  useFrame((state, delta) => {
    const p = progressRef.current;
    if (groupRef.current) {
      // Smooth 360-degree scroll-driven rotation + subtle axis tilt
      const targetRotY = -0.6 + p * Math.PI * 1.85;
      const targetRotX = Math.sin(p * Math.PI) * 0.12;
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        targetRotY,
        4.5,
        delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        targetRotX,
        4.5,
        delta
      );
    }

    // Scroll-zoom detail inspection: subtle zoom in during middle chapter, pull back at end
    const targetZ = p > 0.35 && p < 0.72 ? 6.2 : 7.8;
    const targetY = p > 0.35 && p < 0.72 ? 1.5 : 2.0;
    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      targetZ,
      3.5,
      delta
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      targetY,
      3.5,
      delta
    );
    state.camera.lookAt(0, 0.3, 0);
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={scene} scale={0.78} />
      </Center>
    </group>
  );
}

export default function FleetScene3D({ progressRef }: FleetModelProps) {
  return (
    <Canvas
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 2]}
      camera={{ position: [0, 2.0, 7.8], fov: 36 }}
      className="h-full w-full pointer-events-none"
    >
      <ambientLight intensity={0.45} />
      {/* Key light tinted toward --fg */}
      <directionalLight position={[5, 8, 5]} intensity={1.4} color="#F8FAFC" />
      {/* Rim light tinted toward --action (Warm Amber) */}
      <directionalLight position={[-6, 3, -4]} intensity={1.8} color="#D97706" />

      <Suspense fallback={null}>
        <Environment preset="studio" environmentIntensity={0.45} />
        <FleetModel progressRef={progressRef} />
        <ContactShadows
          position={[0, -1.05, 0]}
          opacity={0.4}
          scale={12}
          blur={2.2}
          far={4}
        />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload("/models/fleet-truck.glb");
