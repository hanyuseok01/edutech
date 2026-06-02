"use client";

type LowPolyStudentProps = {
  position?: [number, number, number];
  happy?: boolean;
};

export function LowPolyStudent({ position = [0, 0, 0], happy = false }: LowPolyStudentProps) {
  return (
    <group position={position} scale={happy ? 1.08 : 1}>
      <mesh position={[0, 1.45, 0]}>
        <sphereGeometry args={[0.34, 18, 18]} />
        <meshStandardMaterial color="#ffd1a6" />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.28, 0.34, 0.72, 12]} />
        <meshStandardMaterial color="#fff7e8" />
      </mesh>
      <mesh position={[-0.24, 0.45, 0]}>
        <boxGeometry args={[0.16, 0.68, 0.16]} />
        <meshStandardMaterial color="#2f6fb3" />
      </mesh>
      <mesh position={[0.24, 0.45, 0]}>
        <boxGeometry args={[0.16, 0.68, 0.16]} />
        <meshStandardMaterial color="#2f6fb3" />
      </mesh>
      <mesh position={[-0.42, 0.95, 0]} rotation={[0, 0, happy ? 0.85 : 0.35]}>
        <boxGeometry args={[0.14, 0.58, 0.14]} />
        <meshStandardMaterial color="#ffd1a6" />
      </mesh>
      <mesh position={[0.42, 0.95, 0]} rotation={[0, 0, happy ? -0.85 : -0.35]}>
        <boxGeometry args={[0.14, 0.58, 0.14]} />
        <meshStandardMaterial color="#ffd1a6" />
      </mesh>
      <mesh position={[-0.12, 1.5, 0.31]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      <mesh position={[0.12, 1.5, 0.31]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
    </group>
  );
}
