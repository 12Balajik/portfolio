"use client";

import { Float, Html, MeshTransmissionMaterial, Sparkles } from "@react-three/drei";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { navModules, type SectionId } from "@/lib/portfolio-data";

type Props = {
  activeSection: SectionId;
  hoveredSection?: SectionId | null;
  mode?: "hero" | "center" | "side";
};

function Joint({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <mesh position={position} scale={scale}>
      <sphereGeometry args={[0.18, 32, 32]} />
      <meshStandardMaterial color="#58e6ff" emissive="#1cc8ff" emissiveIntensity={1.6} metalness={0.55} roughness={0.22} />
    </mesh>
  );
}

export function RobotAssistant({ activeSection, hoveredSection, mode = "hero" }: Props) {
  const group = useRef<THREE.Group>(null);
  const head = useRef<THREE.Mesh>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const banner = useRef<THREE.Group>(null);
  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointerX * 0.28, 0.06);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, pointerY * -0.08, 0.06);
      group.current.position.y = Math.sin(t * 0.85) * 0.04;
    }
    if (head.current) {
      lookTarget.set(pointerX * 0.85, 1.7 + pointerY * 0.45, 1.3);
      head.current.lookAt(lookTarget);
    }
    const hoveredIndex = hoveredSection ? navModules.findIndex((item) => item.id === hoveredSection) : -1;
    const optionAngle = hoveredIndex >= 0 ? (hoveredIndex / navModules.length) * Math.PI * 2 - Math.PI / 2 : 0;
    const side = hoveredIndex >= 0 ? Math.sign(Math.cos(optionAngle)) || 1 : 1;
    const vertical = hoveredIndex >= 0 ? Math.sin(optionAngle) : 0;

    if (rightArm.current) {
      // cursor-following when idle; snaps to point at hovered option
      const targetZ = hoveredSection ? -0.25 - side * 1.15 : -0.25 - pointerX * 0.85;
      const targetX = hoveredSection ? 0.28 + vertical * 0.78 : 0.28 - pointerY * 0.6 + Math.sin(t * 2) * 0.04;
      const targetY = hoveredSection ? side * 0.65 : pointerX * 0.4;
      rightArm.current.rotation.z = THREE.MathUtils.lerp(rightArm.current.rotation.z, targetZ, 0.12);
      rightArm.current.rotation.x = THREE.MathUtils.lerp(rightArm.current.rotation.x, targetX, 0.12);
      rightArm.current.rotation.y = THREE.MathUtils.lerp(rightArm.current.rotation.y, targetY, 0.12);
    }
    if (leftArm.current) {
      const leftZ = hoveredSection ? 0.45 - side * 0.4 + Math.sin(t * 1.7) * 0.06 : 0.3 + pointerX * 0.22 + Math.sin(t * 1.7) * 0.06;
      const leftY = hoveredSection ? -side * 0.28 : -pointerX * 0.18;
      leftArm.current.rotation.z = THREE.MathUtils.lerp(leftArm.current.rotation.z, leftZ, 0.08);
      leftArm.current.rotation.y = THREE.MathUtils.lerp(leftArm.current.rotation.y, leftY, 0.08);
    }
    if (banner.current) {
      banner.current.rotation.y = Math.sin(t * 1.3) * 0.08;
      banner.current.position.y = 1.05 + Math.sin(t * 1.8) * 0.04;
    }
  });

  const scale = mode === "hero" ? 0.92 : mode === "center" ? 0.75 : 0.94;

  return (
    <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.28}>
      <group ref={group} scale={scale}>
        <Sparkles count={55} speed={0.35} size={2.2} color="#58e6ff" opacity={0.55} scale={[4, 4, 4]} />
        <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
          <capsuleGeometry args={[0.58, 1.3, 16, 32]} />
          <meshStandardMaterial color="#101827" metalness={0.72} roughness={0.22} emissive="#081c2e" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0, 0.38, 0.48]} castShadow>
          <boxGeometry args={[0.8, 0.5, 0.08]} />
          <MeshTransmissionMaterial color="#58e6ff" transmission={0.5} thickness={0.15} roughness={0.1} chromaticAberration={0.06} />
        </mesh>
        <mesh ref={head} position={[0, 1.22, 0]} castShadow>
          <sphereGeometry args={[0.46, 48, 48]} />
          <meshStandardMaterial color="#dceaff" metalness={0.42} roughness={0.18} emissive="#15223d" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[-0.16, 1.3, 0.39]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#58e6ff" />
        </mesh>
        <mesh position={[0.16, 1.3, 0.39]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#58e6ff" />
        </mesh>
        <group ref={leftArm} position={[-0.62, 0.46, 0]}>
          <Joint position={[0, 0.24, 0]} />
          <mesh position={[-0.2, -0.16, 0]} rotation={[0, 0, -0.25]} castShadow>
            <capsuleGeometry args={[0.13, 0.85, 12, 24]} />
            <meshStandardMaterial color="#8fa5bd" metalness={0.65} roughness={0.2} />
          </mesh>
        </group>
        <group ref={rightArm} position={[0.62, 0.46, 0]}>
          <Joint position={[0, 0.24, 0]} />
          <mesh position={[0.34, -0.05, 0]} rotation={[0, 0, 1.05]} castShadow>
            <capsuleGeometry args={[0.13, 0.95, 12, 24]} />
            <meshStandardMaterial color="#8fa5bd" metalness={0.65} roughness={0.2} />
          </mesh>
        </group>
        <mesh position={[0, -0.82, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
          <torusGeometry args={[0.82, 0.018, 12, 96]} />
          <meshBasicMaterial color="#58e6ff" transparent opacity={0.75} />
        </mesh>
        {mode === "side" && (
          <group ref={banner} position={[-1.2, 1.05, 0.12]}>
            <mesh>
              <boxGeometry args={[1.8, 0.45, 0.035]} />
              <meshBasicMaterial color="#58e6ff" transparent opacity={0.18} />
            </mesh>
            <Html center transform distanceFactor={5}>
              <div className="rounded border border-cyanx/50 bg-cyanx/10 px-5 py-2 text-xs font-black uppercase tracking-[0.28em] text-cyanx shadow-glow">
                {activeSection}
              </div>
            </Html>
          </group>
        )}
      </group>
    </Float>
  );
}

export function InteractionPlane({ onMove }: { onMove?: (event: ThreeEvent<PointerEvent>) => void }) {
  return (
    <mesh visible={false} onPointerMove={onMove}>
      <planeGeometry args={[20, 20]} />
      <meshBasicMaterial />
    </mesh>
  );
}
