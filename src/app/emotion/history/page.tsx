"use client";

import Link from "next/link";
import { useStudentData } from "@/hooks/useStudentData";
import { formatRelativeDate, getWeeklyEmotionCounts, type EmotionLabel } from "@/lib/studentData";

const emotionIcon: Record<EmotionLabel, string> = {
  좋아요: "😊",
  보통이에요: "😐",
  걱정돼요: "😟",
  화나요: "😡"
};

export default function EmotionHistoryPage() {
  const { data } = useStudentData();
  const counts = getWeeklyEmotionCounts(data?.emotions ?? []);

  return (
    <main className="px-5 py-6 pb-32 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
          <h1 className="text-4xl font-black text-navy">내 마음 기록</h1>
          <p className="mt-3 text-xl font-semibold text-[#40516d]">이번 주 마음을 스탬프로 봐요.</p>
        </section>

        <section className="grid gap-3 sm:grid-cols-4">
          {Object.entries(counts).map(([label, count]) => (
            <article key={label} className="rounded-[24px] bg-white p-5 text-center shadow-soft ring-1 ring-[#dbeafe]">
              <div className="text-4xl" aria-hidden="true">
                {emotionIcon[label as EmotionLabel]}
              </div>
              <p className="mt-2 text-lg font-black text-navy">이번 주 {label}</p>
              <p className="mt-1 text-2xl font-black text-pointBlue">{count}번</p>
            </article>
          ))}
        </section>

        <section className="rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe]">
          <h2 className="text-2xl font-black text-navy">마음 타임라인</h2>
          <div className="mt-5 space-y-3">
            {(data?.emotions ?? []).map((record) => (
              <article key={record.id} className="rounded-2xl bg-skySoft p-5">
                <p className="text-xl font-black text-navy">
                  <span aria-hidden="true">{emotionIcon[record.emotion]}</span> {record.emotion} -{" "}
                  {formatRelativeDate(record.date)}
                </p>
                <p className="mt-2 text-lg font-semibold text-[#40516d]">
                  루틴 {record.completedRoutines}개, {record.memo}
                </p>
              </article>
            ))}
          </div>
        </section>

        <Link
          href="/emotion"
          aria-label="마음 기록하기로 돌아가기"
          className="focus-ring inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-pointBlue px-5 py-4 text-lg font-black text-white"
        >
          오늘 마음 다시 기록하기
        </Link>
      </div>
    </main>
  );
}
