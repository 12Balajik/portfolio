"use client";

import { Environment, PerspectiveCamera, Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import type { SectionId } from "@/lib/portfolio-data";
import { RobotAssistant } from "./RobotAssistant";

type Props = {
  activeSection: SectionId;
  hoveredSection?: SectionId | null;
  mode?: "hero" | "center" | "side";
};

export function PortfolioScene({ activeSection, hoveredSection, mode = "hero" }: Props) {
  const cameraPosition: [number, number, number] = mode === "center" ? [0, 0.65, 7.2] : [0, 0.7, 5.8];

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor("#000000", 0)}
    >
      <PerspectiveCamera makeDefault position={cameraPosition} fov={38} />
      <fog attach="fog" args={["#03040b", 6, 12]} />
      <ambientLight intensity={0.55} />
      <spotLight position={[3, 4, 4]} intensity={6.5} angle={0.45} penumbra={0.7} castShadow color="#9b6cff" />
      <pointLight position={[-3, 2.2, 2]} intensity={4.8} color="#58e6ff" />
      <pointLight position={[0, -1, 2]} intensity={2.6} color="#7dffd2" />
      <Suspense fallback={null}>
        <RobotAssistant activeSection={activeSection} hoveredSection={hoveredSection} mode={mode} />
        <Environment preset="city" />
        <Stars radius={80} depth={30} count={1200} factor={3} saturation={0} fade speed={0.3} />
      </Suspense>
    </Canvas>
  );
}
