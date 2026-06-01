export function StudentHero() {
  return (
    <section className="overflow-hidden rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-10">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl space-y-4">
          <p className="inline-flex rounded-full bg-mint px-5 py-3 text-base font-bold text-navy">
            해밀이음과 함께해요
          </p>
          <h1 className="text-4xl font-black leading-tight text-navy sm:text-5xl lg:text-6xl">
            오늘도 천천히 해볼까요?
          </h1>
          <div className="space-y-2 text-xl font-semibold leading-8 text-[#40516d] sm:text-2xl">
            <p>해밀이음이 옆에서 도와줄게요.</p>
            <p>하나씩 눌러보며 연습해요.</p>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="grid min-h-48 grid-cols-2 gap-4 rounded-[28px] bg-skySoft p-5 sm:min-w-80"
        >
          {["읽기", "대화", "미션", "마음"].map((label) => (
            <div
              key={label}
              className="flex items-center justify-center rounded-3xl bg-white text-2xl font-black text-navy shadow-sm"
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
