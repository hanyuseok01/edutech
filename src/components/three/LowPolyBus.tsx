"use client";

type LowPolyBusProps = {
  position?: [number, number, number];
  active?: boolean;
};

export function LowPolyBus({ position = [0, 0, 0], active = false }: LowPolyBusProps) {
  return (
    <group position={position}>
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[3.2, 1.5, 1.35]} />
        <meshStandardMaterial color="#eaf4ff" emissive={active ? "#60a5fa" : "#000000"} emissiveIntensity={active ? 0.2 : 0} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[3.28, 0.42, 1.4]} />
        <meshStandardMaterial color="#2f80ed" />
      </mesh>
      {[-1.05, -0.35, 0.35, 1.05].map((x) => (
        <mesh key={x} position={[x, 1.12, 0.72]}>
          <boxGeometry args={[0.46, 0.42, 0.04]} />
          <meshStandardMaterial color="#8ed8ff" />
        </mesh>
      ))}
      <mesh position={[-1.25, 0.15, 0.72]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.12, 18]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      <mesh position={[1.25, 0.15, 0.72]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.12, 18]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      {active ? (
        <mesh position={[0, 1.85, 0]}>
          <boxGeometry args={[3.65, 0.1, 1.75]} />
          <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={1.2} transparent opacity={0.58} />
        </mesh>
      ) : null}
    </group>
  );
}
