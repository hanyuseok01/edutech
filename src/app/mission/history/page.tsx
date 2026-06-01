"use client";

import Link from "next/link";
import { useStudentData } from "@/hooks/useStudentData";
import { formatRelativeDate } from "@/lib/studentData";

export default function MissionHistoryPage() {
  const { data } = useStudentData();

  return (
    <main className="px-5 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
          <h1 className="text-4xl font-black text-navy">미션 기록</h1>
          <p className="mt-3 text-xl font-semibold text-[#40516d]">
            내가 해낸 연습을 모아봐요.
          </p>
        </section>

        <section className="space-y-3">
          {(data?.missions ?? []).map((record) => (
            <article key={record.id} className="rounded-[24px] bg-white p-5 shadow-soft ring-1 ring-[#dbeafe]">
              <p className="text-2xl font-black text-navy">⭐ {record.missionTitle}</p>
              <p className="mt-2 text-lg font-bold text-[#40516d]">
                {formatRelativeDate(record.date)} · {record.completedSteps}/{record.totalSteps} 단계
              </p>
              <p className="mt-2 rounded-2xl bg-cream p-3 text-lg font-black text-navy">{record.rewardBadge}</p>
            </article>
          ))}
          {(data?.missions.length ?? 0) === 0 ? (
            <p className="rounded-[24px] bg-white p-6 text-xl font-bold text-navy shadow-soft">
              아직 기록이 없어요. 첫 미션을 시작해볼까요?
            </p>
          ) : null}
        </section>

        <Link
          href="/mission"
          aria-label="미션 페이지로 돌아가기"
          className="focus-ring inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-pointBlue px-5 py-4 text-lg font-black text-white"
        >
          미션 더 하기
        </Link>
      </div>
    </main>
  );
}
