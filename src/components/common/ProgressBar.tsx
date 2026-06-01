type ProgressBarProps = {
  value: number;
  label: string;
};

export function ProgressBar({ value, label }: ProgressBarProps) {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div aria-label={`${label} ${safeValue}퍼센트`}>
      <div className="mb-2 flex items-center justify-between gap-3 text-base font-bold text-navy">
        <span>{label}</span>
        <span>{safeValue}%</span>
      </div>
      <div className="h-4 overflow-hidden rounded-full bg-skyWash">
        <div
          className="h-full rounded-full bg-pointBlue transition-all duration-500 ease-out"
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
