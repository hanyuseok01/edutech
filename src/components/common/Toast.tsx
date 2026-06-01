"use client";

type ToastProps = {
  message: string;
};

export function Toast({ message }: ToastProps) {
  return (
    <div className="stamp-pop rounded-2xl bg-navy px-5 py-4 text-center text-lg font-black text-white shadow-soft">
      {message}
    </div>
  );
}
