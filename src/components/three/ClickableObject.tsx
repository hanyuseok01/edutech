"use client";

import type { ThreeEvent } from "@react-three/fiber";
import type { ReactNode } from "react";

type ClickableObjectProps = {
  active?: boolean;
  onClick?: () => void;
  children: ReactNode;
};

export function ClickableObject({ active = false, onClick, children }: ClickableObjectProps) {
  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onClick?.();
  };

  return (
    <group onClick={handleClick} onPointerOver={(event: ThreeEvent<PointerEvent>) => event.stopPropagation()}>
      {children}
      {active ? (
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={1.6} transparent opacity={0.72} />
        </mesh>
      ) : null}
    </group>
  );
}
