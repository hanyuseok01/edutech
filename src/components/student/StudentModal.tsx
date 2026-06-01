import { X } from "lucide-react";
import type { ReactNode } from "react";

type StudentModalProps = {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  actionLabel?: string;
};

export function StudentModal({
  open,
  title,
  children,
  onClose,
  actionLabel = "닫기"
}: StudentModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#08204a]/45 px-4 py-4 backdrop-blur-sm sm:items-center sm:py-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-modal-title"
    >
      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[30px] bg-white p-5 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id="student-modal-title" className="text-2xl font-black leading-tight text-navy sm:text-3xl">
            {title}
          </h2>
          <button
            type="button"
            aria-label="창 닫기"
            onClick={onClose}
            className="focus-ring flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-skySoft text-navy transition hover:bg-skyWash"
          >
            <X aria-hidden="true" size={28} />
          </button>
        </div>
        {children}
        <button
          type="button"
          aria-label={`${actionLabel} 버튼`}
          onClick={onClose}
          className="focus-ring mt-7 min-h-14 w-full rounded-2xl bg-navy px-6 py-4 text-lg font-black text-white transition hover:bg-[#123a78]"
        >
          {actionLabel}
        </button>
      </div>
    </div>
  );
}
