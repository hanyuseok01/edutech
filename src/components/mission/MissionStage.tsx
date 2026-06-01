import type { ReactNode } from "react";
import { SafeImage } from "@/components/common/SafeImage";

type MissionStageProps = {
  backgroundSrc: string;
  backgroundAlt: string;
  onMiss?: () => void;
  children: ReactNode;
  className?: string;
};

export function MissionStage({
  backgroundSrc,
  backgroundAlt,
  onMiss,
  children,
  className = ""
}: MissionStageProps) {
  return (
    <section className={`relative overflow-hidden rounded-[34px] bg-white shadow-soft ring-1 ring-[#dbeafe] ${className}`}>
      {onMiss ? (
        <button
          type="button"
          aria-label="빈 곳을 눌러 힌트 보기"
          onClick={onMiss}
          className="absolute inset-0 z-[1] cursor-default"
        />
      ) : null}
      <div className="relative min-h-[44rem] sm:min-h-[46rem]">
        <SafeImage
          src={backgroundSrc}
          alt={backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          fallbackLabel="배경 준비 중"
        />
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-[#08204a]/24 via-transparent to-white/10" />
        <div className="relative z-[3] h-full min-h-[44rem] sm:min-h-[46rem]">{children}</div>
      </div>
    </section>
  );
}
