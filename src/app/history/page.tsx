"use client";

import Link from "next/link";
import { ProgressBar } from "@/components/common/ProgressBar";
import { useStudentData } from "@/hooks/useStudentData";
import { formatRelativeDate, getToday } from "@/lib/studentData";

export default function HistoryPage() {
  const { data } = useStudentData();
  const todayEmotion = data?.emotions.find((record) => record.date === getToday());
  const routinePercent = todayEmotion ? Math.round((todayEmotion.completedRoutines / 3) * 100) : 0;
  const missionCount = data?.missions.length ?? 0;

  const activities = [
    ...(data?.emotions.map((record) => ({
      id: record.id,
      date: record.date,
      title: `마음 기록: ${record.emotion}`,
      detail: `루틴 ${record.completedRoutines}개`
    })) ?? []),
    ...(data?.missions.map((record) => ({
      id: record.id,
      date: record.date,
      title: `미션 완료: ${record.missionTitle}`,
      detail: record.rewardBadge
    })) ?? []),
    ...(data?.readings.map((record) => ({
      id: record.id,
      date: record.date,
      title: `읽기 완료: ${record.storyTitle}`,
      detail: `${record.completedSentences}문장`
    })) ?? []),
    ...(data?.chats.map((record) => ({
      id: record.id,
      date: record.date,
      title: `대화 연습: ${record.scenario}`,
      detail: record.feedback
    })) ?? [])
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main className="px-5 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
          <h1 className="text-4xl font-black text-navy">나의 활동 기록</h1>
          <p className="mt-3 text-xl font-semibold text-[#40516d]">오늘 무엇을 했는지 볼 수 있어요.</p>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          <article className="rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe]">
            <h2 className="text-2xl font-black text-navy">오늘 완료율</h2>
            <div className="mt-5">
              <ProgressBar value={routinePercent} label="루틴" />
            </div>
          </article>
          <article className="rounded-[28px] bg-cream p-6 shadow-soft ring-1 ring-[#ffe0ab]">
            <h2 className="text-2xl font-black text-navy">미션 성공</h2>
            <p className="mt-4 text-4xl font-black text-pointBlue">{missionCount}회</p>
          </article>
        </section>

        <section className="space-y-3">
          {activities.map((activity) => (
            <article key={activity.id} className="rounded-[24px] bg-white p-5 shadow-soft ring-1 ring-[#dbeafe]">
              <p className="text-xl font-black text-navy">{activity.title}</p>
              <p className="mt-2 text-lg font-bold text-[#40516d]">
                {formatRelativeDate(activity.date)} · {activity.detail}
              </p>
            </article>
          ))}
        </section>

        <Link
          href="/profile"
          aria-label="프로필로 이동"
          className="focus-ring inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-pointBlue px-5 py-4 text-lg font-black text-white"
        >
          나의 기록 크게 보기
        </Link>
      </div>
    </main>
  );
}
