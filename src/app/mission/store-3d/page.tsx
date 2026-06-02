import { MissionLayout } from "@/components/mission/MissionLayout";
import { Store3DMission } from "@/components/three/Store3DMission";

export default function Store3DPage() {
  return (
    <MissionLayout eyebrow="3D 실험 미션" title="편의점 이용하기 3D" progressLabel="3D 체험" progress={0}>
      <Store3DMission />
    </MissionLayout>
  );
}
