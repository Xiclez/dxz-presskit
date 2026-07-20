"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* Shared, module-level normalized pointer (-1..1). The canvas sits behind the
   content with pointer-events disabled, so we track the window directly rather
   than relying on R3F's own pointer (which never receives events here). */
const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true }
  );
}

/* ---------------------------------------------------------------- */
/*  WIREFRAME TERRAIN                                                */
/*  A plane whose vertices are displaced by layered sine waves and   */
/*  scrolled toward the camera to read as endless flowing terrain.   */
/* ---------------------------------------------------------------- */
function Terrain() {
  const meshRef = useRef<THREE.Mesh>(null);
  const SEG = 48;
  const SIZE = 42;

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG);
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, []);

  // Cache the flat base X/Z so displacement is always computed from origin.
  const base = useMemo(() => {
    const pos = geometry.attributes.position;
    const arr = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      arr[i * 2] = pos.getX(i);
      arr[i * 2 + 1] = pos.getZ(i);
    }
    return arr;
  }, [geometry]);

  useFrame((_, delta) => {
    const t = performance.now() * 0.00018;
    const pos = geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 2];
      const z = base[i * 2 + 1];
      const y =
        Math.sin(x * 0.35 + t * 6) * 0.9 +
        Math.cos(z * 0.4 + t * 4) * 0.8 +
        Math.sin((x + z) * 0.22 + t * 3) * 0.6;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;

    if (meshRef.current) {
      // Slow yaw + subtle mouse-driven tilt.
      meshRef.current.rotation.y += delta * 0.03;
      meshRef.current.rotation.z = THREE.MathUtils.lerp(
        meshRef.current.rotation.z,
        pointer.x * 0.08,
        0.05
      );
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, -2.4, 0]}>
      <meshBasicMaterial
        color="#ffffff"
        wireframe
        transparent
        opacity={0.22}
      />
    </mesh>
  );
}

/* ---------------------------------------------------------------- */
/*  PARTICLE FIELD                                                   */
/* ---------------------------------------------------------------- */
function Particles({ count = 900 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 40;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.012;
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      pointer.y * 0.05,
      0.04
    );
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ffffff"
        size={0.028}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

/* ---------------------------------------------------------------- */
/*  CAMERA RIG — parallax toward the smoothed pointer                */
/* ---------------------------------------------------------------- */
function Rig() {
  const { camera } = useThree();
  useFrame(() => {
    pointer.x += (pointer.tx - pointer.x) * 0.045;
    pointer.y += (pointer.ty - pointer.y) * 0.045;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 1.6, 0.05);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      1.1 + -pointer.y * 0.8,
      0.05
    );
    camera.lookAt(0, -1, -2);
  });
  return null;
}

export default function TechScene() {
  return (
    <div
      className="fixed inset-0 -z-10 h-dvh w-full"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 1.1, 8], fov: 62, near: 0.1, far: 60 }}
      >
        <color attach="background" args={["#000000"]} />
        <fog attach="fog" args={["#000000", 9, 30]} />
        <Terrain />
        <Particles />
        <Rig />
      </Canvas>
      {/* Vignette + top fade so the HUD content always stays legible. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.85)_100%)]" />
    </div>
  );
}
