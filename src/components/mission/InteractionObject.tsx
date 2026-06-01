import type { ReactNode } from "react";
import { SafeImage } from "@/components/common/SafeImage";

type InteractionObjectProps = {
  src: string;
  alt: string;
  label: string;
  onClick: () => void;
  className?: string;
  imageClassName?: string;
  active?: boolean;
  children?: ReactNode;
};

export function InteractionObject({
  src,
  alt,
  label,
  onClick,
  className = "",
  imageClassName = "",
  active = true,
  children
}: InteractionObjectProps) {
  return (
    <div className={`absolute min-h-[72px] min-w-[72px] ${className}`}>
      <SafeImage
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 70vw, 520px"
        className={`object-contain drop-shadow-[0_18px_22px_rgba(11,42,91,0.18)] ${imageClassName}`}
      />
      <button
        type="button"
        aria-label={label}
        onClick={onClick}
        className={`focus-ring absolute inset-0 z-10 min-h-[72px] min-w-[72px] cursor-pointer rounded-[28px] bg-transparent transition duration-200 hover:scale-[1.04] hover:shadow-[0_20px_42px_rgba(59,130,246,0.28)] active:scale-95 ${
          active ? "object-glow ring-4 ring-pointBlue/55" : ""
        }`}
      >
        <span className="sr-only">{label}</span>
      </button>
      {children ? <div className="pointer-events-none absolute inset-0 z-20">{children}</div> : null}
    </div>
  );
}
