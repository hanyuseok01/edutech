import { Star } from "lucide-react";

type RewardToastProps = {
  message: string;
};

export function RewardToast({ message }: RewardToastProps) {
  return (
    <div className="animate-[pop_220ms_ease-out] rounded-3xl bg-cream p-5 text-lg font-black text-navy ring-1 ring-[#ffe0ab]">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-pointBlue shadow-sm">
          <Star aria-hidden="true" fill="currentColor" />
        </span>
        <span>{message}</span>
      </div>
    </div>
  );
}
