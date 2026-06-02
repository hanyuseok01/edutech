"use client";

import { Canvas } from "@react-three/fiber";
import type { ReactNode } from "react";

type ThreeMissionCanvasProps = {
  children: ReactNode;
  camera?: {
    position: [number, number, number];
    fov?: number;
  };
};

export function ThreeMissionCanvas({
  children,
  camera = { position: [0, 5.2, 8.5], fov: 45 }
}: ThreeMissionCanvasProps) {
  return (
    <div className="relative h-[460px] overflow-hidden rounded-[34px] bg-[#dff5ff] shadow-soft ring-1 ring-[#dbeafe] sm:h-[560px] lg:h-[640px]">
      <Canvas dpr={[1, 1.5]} camera={camera} shadows={false}>
        <color attach="background" args={["#dff5ff"]} />
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 8, 5]} intensity={1.05} />
        {children}
      </Canvas>
    </div>
  );
}
