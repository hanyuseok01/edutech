import { SafeImage } from "@/components/common/SafeImage";
import { assetPaths } from "@/lib/assets";

type CharacterLayerProps = {
  type:
    | "student"
    | "studentHappy"
    | "studentWalk"
    | "studentSideWalk"
    | "studentThinking"
    | "studentConfused"
    | "ai"
    | "aiHi"
    | "aiNice"
    | "aiThinking"
    | "teacher";
  alt: string;
  className?: string;
  motion?: "idle" | "float" | "walk" | "happy";
  priority?: boolean;
};

const srcByType = {
  student: assetPaths.student,
  studentHappy: assetPaths.studentHappy,
  studentWalk: assetPaths.studentWalk,
  studentSideWalk: assetPaths.studentSideWalk,
  studentThinking: assetPaths.studentThinking,
  studentConfused: assetPaths.studentConfused,
  ai: assetPaths.aiRobot,
  aiHi: assetPaths.aiRobotHi,
  aiNice: assetPaths.aiRobotNice,
  aiThinking: assetPaths.aiRobotThinking,
  teacher: assetPaths.teacher
};

const motionClass = {
  idle: "game-idle",
  float: "game-float",
  walk: "game-walk",
  happy: "game-happy"
};

export function CharacterLayer({
  type,
  alt,
  className = "",
  motion = "idle",
  priority = false
}: CharacterLayerProps) {
  return (
    <div className={`pointer-events-none overflow-visible ${motionClass[motion]} ${className}`}>
      <SafeImage
        src={srcByType[type]}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 48vw, 240px"
        className="object-contain drop-shadow-[0_18px_24px_rgba(11,42,91,0.24)]"
        fallbackLabel="캐릭터 준비 중"
      />
    </div>
  );
}
