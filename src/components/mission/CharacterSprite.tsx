import { AssetCrop } from "@/components/mission/AssetCrop";

type StudentPose = "default" | "walking" | "success" | "confused";
type AiPose = "guide" | "happy" | "thinking";

const studentPosition: Record<StudentPose, string> = {
  default: "15% 20%",
  walking: "86% 20%",
  success: "30% 82%",
  confused: "75% 82%"
};

const aiPosition: Record<AiPose, string> = {
  guide: "15% 22%",
  happy: "30% 82%",
  thinking: "76% 82%"
};

export function StudentSprite({ pose, className = "" }: { pose: StudentPose; className?: string }) {
  return (
    <AssetCrop
      src="/mission/student-sheet.png"
      alt={`학생 캐릭터 ${pose}`}
      position={studentPosition[pose]}
      className={`rounded-[28px] bg-white/70 ${className}`}
      imageClassName="scale-[1.55]"
    />
  );
}

export function AiFriendSprite({ pose, className = "" }: { pose: AiPose; className?: string }) {
  return (
    <AssetCrop
      src="/mission/ai-friend-sheet.png"
      alt={`AI 친구 캐릭터 ${pose}`}
      position={aiPosition[pose]}
      className={`rounded-[28px] bg-white/70 ${className}`}
      imageClassName="scale-[1.55]"
    />
  );
}

export function TeacherGuide({ className = "" }: { className?: string }) {
  return (
    <AssetCrop
      src="/mission/teacher.png"
      alt="선생님 캐릭터"
      position="50% 42%"
      className={`rounded-[28px] bg-white/70 ${className}`}
      imageClassName="scale-[1.04]"
    />
  );
}
