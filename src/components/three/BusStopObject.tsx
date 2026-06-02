"use client";

type BusStopObjectProps = {
  position?: [number, number, number];
  active?: boolean;
};

export function BusStopObject({ position = [0, 0, 0], active = false }: BusStopObjectProps) {
  return (
    <group position={position}>
      <mesh position={[0, 1.45, 0]}>
        <boxGeometry args={[1.8, 0.16, 0.9]} />
        <meshStandardMaterial color="#3b82f6" emissive={active ? "#3b82f6" : "#000000"} emissiveIntensity={active ? 0.45 : 0} />
      </mesh>
      <mesh position={[-0.72, 0.75, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 1.45, 12]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>
      <mesh position={[0.72, 0.75, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 1.45, 12]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>
      <mesh position={[0, 0.38, 0.08]}>
        <boxGeometry args={[1.25, 0.18, 0.36]} />
        <meshStandardMaterial color="#b7791f" />
      </mesh>
      <mesh position={[-1.08, 1.05, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.06, 18]} />
        <meshStandardMaterial color="#1d4ed8" emissive={active ? "#60a5fa" : "#000000"} emissiveIntensity={active ? 0.7 : 0} />
      </mesh>
      <mesh position={[-1.08, 0.76, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.5, 10]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>
    </group>
  );
}
