export function SuccessStamp({ label = "SUCCESS" }: { label?: string }) {
  return (
    <div className="stamp-pop inline-flex min-h-24 min-w-24 items-center justify-center rounded-full bg-pointBlue px-6 py-5 text-2xl font-black text-white shadow-lg shadow-blue-500/25">
      {label}
    </div>
  );
}
