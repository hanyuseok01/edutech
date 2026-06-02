"use client";

type StopBellObjectProps = {
  position?: [number, number, number];
  active?: boolean;
};

export function StopBellObject({ position = [0, 0, 0], active = false }: StopBellObjectProps) {
  return (
    <group position={position}>
      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[0.9, 1.05, 0.14]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <cylinderGeometry args={[0.34, 0.34, 0.16, 28]} />
        <meshStandardMaterial color="#ef4444" emissive={active ? "#ef4444" : "#000000"} emissiveIntensity={active ? 1.2 : 0.2} />
      </mesh>
      {active ? (
        <mesh position={[0, 0, 0.08]}>
          <cylinderGeometry args={[0.47, 0.47, 0.04, 28]} />
          <meshStandardMaterial color="#fecaca" emissive="#ef4444" emissiveIntensity={0.9} transparent opacity={0.52} />
        </mesh>
      ) : null}
    </group>
  );
}
