export function TodayMission() {
  return (
    <article className="rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <p className="inline-flex rounded-full bg-skySoft px-4 py-2 text-base font-bold text-pointBlue">
            60% 했어요
          </p>
          <h2 className="text-3xl font-black text-navy">오늘의 미션</h2>
          <p className="max-w-2xl text-xl font-semibold leading-9 text-[#40516d]">
            버스 안내 방송을 듣고 내릴 곳을 확인해요.
          </p>
        </div>
        <button
          type="button"
          aria-label="오늘의 미션 계속하기"
          className="focus-ring min-h-16 rounded-2xl bg-pointBlue px-7 py-4 text-xl font-black text-white shadow-lg shadow-blue-500/25 transition hover:bg-[#2563eb]"
        >
          계속하기
        </button>
      </div>
      <div className="mt-8" aria-label="오늘의 미션 진행률 60퍼센트">
        <div className="h-5 overflow-hidden rounded-full bg-skyWash">
          <div className="h-full w-[60%] rounded-full bg-pointBlue" />
        </div>
      </div>
    </article>
  );
}
