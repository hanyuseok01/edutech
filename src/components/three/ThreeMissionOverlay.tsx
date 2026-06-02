"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Volume2 } from "lucide-react";
import { ProgressBar } from "@/components/common/ProgressBar";

type ThreeMissionOverlayProps = {
  title: string;
  step: number;
  total: number;
  progress: number;
  mission: string;
  aiMessage: string;
  hint: string;
  ctaLabel?: string;
  onCta?: () => void;
  onHint: () => void;
  children?: ReactNode;
};

export function ThreeMissionOverlay({
  title,
  step,
  total,
  progress,
  mission,
  aiMessage,
  hint,
  ctaLabel,
  onCta,
  onHint,
  children
}: ThreeMissionOverlayProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-3 sm:p-5">
      <section className="pointer-events-auto max-w-[26rem] rounded-[26px] bg-white/94 p-4 shadow-soft ring-1 ring-[#dbeafe] backdrop-blur-md">
        <p className="text-sm font-black text-pointBlue">
          STEP {step} / {total}
        </p>
        <h2 className="mt-1 text-2xl font-black text-navy">{title}</h2>
        <p className="mt-2 text-base font-bold leading-7 text-[#40516d] sm:text-lg">{mission}</p>
        <div className="mt-3">
          <ProgressBar value={progress} label={`${progress}%`} />
        </div>
      </section>

      <div className="pointer-events-auto mx-auto w-full max-w-4xl space-y-3">
        {children}
        {ctaLabel && onCta ? (
          <button
            type="button"
            aria-label={ctaLabel}
            onClick={onCta}
            className="focus-ring min-h-14 w-full rounded-3xl bg-pointBlue px-6 py-4 text-lg font-black text-white shadow-lg shadow-blue-500/25 transition hover:scale-[1.01] active:scale-95 sm:mx-auto sm:block sm:max-w-sm"
          >
            {ctaLabel}
          </button>
        ) : null}
        <aside className="grid grid-cols-[1fr_auto_auto] items-center gap-2 rounded-[26px] bg-white/96 p-3 shadow-[0_16px_48px_rgba(11,42,91,0.22)] ring-1 ring-[#dbeafe] backdrop-blur-md">
          <p className="min-w-0 rounded-2xl bg-white px-3 py-2 text-sm font-black leading-6 text-navy sm:text-base">
            AI 친구: &quot;{aiMessage}&quot;
          </p>
          <button
            type="button"
            aria-label="3D 힌트 보기"
            onClick={onHint}
            className="focus-ring min-h-11 rounded-2xl bg-skySoft px-3 py-2 text-sm font-black text-pointBlue"
            title={hint}
          >
            힌트
          </button>
          <button
            type="button"
            aria-label="3D 다시 듣기"
            onClick={onHint}
            className="focus-ring inline-flex min-h-11 items-center justify-center rounded-2xl bg-cream px-3 py-2 text-sm font-black text-navy"
          >
            <Volume2 aria-hidden="true" size={18} />
          </button>
        </aside>
      </div>

      <Link href="/mission" aria-label="우리 동네 연습으로 돌아가기" className="sr-only">
        우리 동네 연습으로
      </Link>
    </div>
  );
}
