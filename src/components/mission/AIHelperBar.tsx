"use client";

import { Volume2 } from "lucide-react";
import { SafeImage } from "@/components/common/SafeImage";
import { assetPaths } from "@/lib/assets";

type AIHelperBarProps = {
  message: string;
  onHint: () => void;
  onReplay?: () => void;
};

export function AIHelperBar({ message, onHint, onReplay }: AIHelperBarProps) {
  return (
    <aside className="pointer-events-auto grid grid-cols-[4.5rem_1fr] gap-3 rounded-[28px] border border-white/70 bg-white/95 p-3 shadow-[0_16px_48px_rgba(11,42,91,0.24)] ring-1 ring-[#dbeafe] backdrop-blur-md sm:grid-cols-[5.5rem_1fr_auto_auto] sm:items-center sm:p-4">
      <div className="relative row-span-2 mx-auto h-16 w-16 sm:row-span-1 sm:mx-0 sm:h-24 sm:w-24">
        <SafeImage
          src={assetPaths.aiRobot}
          alt="AI 친구"
          fill
          sizes="96px"
          className="game-float object-contain drop-shadow-[0_12px_16px_rgba(11,42,91,0.18)]"
          fallbackLabel="AI"
        />
      </div>
      <div className="min-w-0 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-[#e2eeff]">
        <p className="whitespace-normal break-words text-base font-black leading-7 text-navy [text-shadow:0_1px_0_rgba(255,255,255,0.85)] sm:text-lg sm:leading-8">
          AI 친구: "{message}"
        </p>
      </div>
      <div className="col-span-2 flex min-w-0 gap-2 sm:col-span-1 sm:contents">
        <button
          type="button"
          aria-label="힌트 보기"
          onClick={onHint}
          className="focus-ring min-h-12 flex-1 rounded-2xl bg-skySoft px-4 py-3 text-base font-black text-pointBlue hover:bg-skyWash sm:flex-none"
        >
          힌트
        </button>
        <button
          type="button"
          aria-label="다시 듣기"
          onClick={onReplay ?? onHint}
          className="focus-ring inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-cream px-4 py-3 text-base font-black text-navy hover:bg-[#ffedc7] sm:flex-none"
        >
          <Volume2 aria-hidden="true" size={20} />
          듣기
        </button>
      </div>
    </aside>
  );
}
