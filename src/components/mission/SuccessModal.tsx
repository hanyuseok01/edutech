import Link from "next/link";
import { CharacterLayer } from "@/components/mission/CharacterLayer";

type SuccessModalProps = {
  onRestart: () => void;
};

export function SuccessModal({ onRestart }: SuccessModalProps) {
  return (
    <section className="relative overflow-hidden rounded-[34px] bg-gradient-to-br from-[#fff7e8] via-[#e8fff5] to-[#eaf4ff] p-6 text-center shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
      <div className="pointer-events-none absolute inset-0 success-sparkles" />
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-[1fr_1fr] md:items-center">
        <div className="relative mx-auto h-72 w-52 sm:h-96 sm:w-72">
          <CharacterLayer type="student" alt="성공한 학생 캐릭터" motion="happy" className="absolute inset-0" priority />
        </div>
        <div className="relative z-10">
          <div className="stamp-pop mx-auto inline-flex min-h-24 min-w-24 items-center justify-center rounded-full bg-pointBlue px-6 py-5 text-2xl font-black text-white shadow-lg shadow-blue-500/25">
            SUCCESS
          </div>
          <h1 className="mt-6 text-3xl font-black leading-tight text-navy sm:text-5xl">
            혼자서도 버스를 탈 수 있게 되었어요!
          </h1>
          <p className="mt-4 text-xl font-bold leading-9 text-[#40516d]">
            잘했어요. 별 스탬프가 기록에 저장됐어요.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              aria-label="버스 미션 다시 연습하기"
              onClick={onRestart}
              className="focus-ring min-h-14 rounded-2xl bg-white px-5 py-4 text-lg font-black text-pointBlue shadow-sm hover:bg-skySoft"
            >
              다시 연습하기
            </button>
            <Link
              href="/mission"
              aria-label="다음 미션 가기"
              className="focus-ring inline-flex min-h-14 items-center justify-center rounded-2xl bg-navy px-5 py-4 text-lg font-black text-white"
            >
              다음 미션 가기
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
