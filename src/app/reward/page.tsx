"use client";

import Link from "next/link";
import { useStudentData } from "@/hooks/useStudentData";

export default function RewardPage() {
  const { data } = useStudentData();
  const rewards = [
    ...(data?.missions.map((record) => record.rewardBadge) ?? []),
    ...(data?.readings.map(() => "읽기 별 스탬프") ?? []),
    ...(data?.chats.map(() => "따뜻한 말 배지") ?? [])
  ];

  return (
    <main className="px-5 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
          <h1 className="text-4xl font-black text-navy">칭찬 스탬프</h1>
          <p className="mt-3 text-xl font-semibold text-[#40516d]">해낸 만큼 별이 모여요.</p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rewards.map((reward, index) => (
            <article key={`${reward}-${index}`} className="rounded-[28px] bg-cream p-6 text-center shadow-soft ring-1 ring-[#ffe0ab]">
              <div className="text-5xl" aria-hidden="true">⭐</div>
              <p className="mt-4 text-xl font-black text-navy">{reward}</p>
            </article>
          ))}
          {rewards.length === 0 ? (
            <p className="rounded-[28px] bg-white p-6 text-xl font-bold text-navy shadow-soft">
              아직 스탬프가 없어요. 오늘 하나 해볼까요?
            </p>
          ) : null}
        </section>

        <Link
          href="/"
          aria-label="홈으로 돌아가기"
          className="focus-ring inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-pointBlue px-5 py-4 text-lg font-black text-white"
        >
          홈으로 가기
        </Link>
      </div>
    </main>
  );
}
