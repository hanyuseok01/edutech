import { Volume2 } from "lucide-react";
import { CharacterLayer } from "@/components/mission/CharacterLayer";

type AIHelperProps = {
  message: string;
  onHint?: () => void;
};

export function AIHelper({ message, onHint }: AIHelperProps) {
  return (
    <aside className="grid gap-3 rounded-[28px] bg-white/95 p-3 shadow-soft ring-1 ring-[#dbeafe] backdrop-blur sm:grid-cols-[5.5rem_1fr_auto] sm:items-center sm:p-4">
      <CharacterLayer type="ai" alt="AI 친구" motion="float" className="mx-auto h-16 w-16 sm:mx-0 sm:h-24 sm:w-24" />
      <p className="min-w-0 text-base font-black leading-7 text-navy sm:text-lg sm:leading-8">AI 친구: “{message}”</p>
      <button
        type="button"
        aria-label="AI 친구 힌트 듣기"
        onClick={onHint}
        className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-skySoft px-4 py-3 text-base font-black text-pointBlue hover:bg-skyWash sm:min-h-14 sm:px-5 sm:py-4 sm:text-lg"
      >
        <Volume2 aria-hidden="true" />
        힌트
      </button>
    </aside>
  );
}
