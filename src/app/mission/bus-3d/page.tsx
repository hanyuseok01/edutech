import { MissionLayout } from "@/components/mission/MissionLayout";
import { Bus3DMission } from "@/components/three/Bus3DMission";

export default function Bus3DPage() {
  return (
    <MissionLayout eyebrow="3D 실험 미션" title="버스 타기 3D" progressLabel="3D 체험" progress={0}>
      <Bus3DMission />
    </MissionLayout>
  );
}
