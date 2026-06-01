"use client";

import Link from "next/link";
import { ProgressBar } from "@/components/common/ProgressBar";
import { useStudentData } from "@/hooks/useStudentData";
import { formatRelativeDate, getToday } from "@/lib/studentData";

export default function ProfilePage() {
  const { data } = useStudentData();
  const todayEmotion = data?.emotions.find((record) => record.date === getToday());
  const todayMissions = data?.missions.filter((record) => record.date === getToday()).length ?? 0;
  const weeklyMissions =
    data?.missions.filter((record) => {
      const diff = (new Date(getToday()).getTime() - new Date(record.date).getTime()) / 86400000;
      return diff >= 0 && diff < 7;
    }).length ?? 0;
  const routinePercent = todayEmotion ? Math.round((todayEmotion.completedRoutines / 3) * 100) : 0;
  const recent = [
    ...(data?.emotions ?? []),
    ...(data?.missions ?? []),
    ...(data?.readings ?? []),
    ...(data?.chats ?? [])
  ].slice(0, 4);

  return (
    <main className="px-5 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
          <h1 className="text-4xl font-black text-navy">나의 기록</h1>
          <p className="mt-3 text-xl font-semibold text-[#40516d]">내가 얼마나 했는지 볼 수 있어요.</p>
        </section>

        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <article className="rounded-[28px] bg-mint p-6 shadow-soft">
            <h2 className="text-xl font-black text-navy">오늘 감정</h2>
            <p className="mt-4 text-3xl font-black text-navy">{todayEmotion?.emotion ?? "아직 기록 전"}</p>
          </article>
          <article className="rounded-[28px] bg-white p-6 shadow-soft">
            <h2 className="text-xl font-black text-navy">오늘 루틴</h2>
            <div className="mt-4">
              <ProgressBar value={routinePercent} label="완료" />
            </div>
          </article>
          <article className="rounded-[28px] bg-skySoft p-6 shadow-soft">
            <h2 className="text-xl font-black text-navy">이번 주 미션</h2>
            <p className="mt-4 text-3xl font-black text-pointBlue">{weeklyMissions}회</p>
          </article>
          <article className="rounded-[28px] bg-cream p-6 shadow-soft">
            <h2 className="text-xl font-black text-navy">칭찬 스탬프</h2>
            <p className="mt-4 text-3xl font-black text-navy">
              {(data?.missions.length ?? 0) + (data?.readings.length ?? 0) + (data?.chats.length ?? 0)}개
            </p>
          </article>
        </section>

        <section className="rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe]">
          <h2 className="text-2xl font-black text-navy">최근 활동</h2>
          <div className="mt-5 grid gap-3">
            {recent.map((record) => (
              <p key={record.id} className="rounded-2xl bg-skySoft p-4 text-lg font-bold text-navy">
                {formatRelativeDate(record.date)}에 기록했어요.
              </p>
            ))}
          </div>
        </section>

        <div className="grid gap-3 sm:grid-cols-3">
          <Link href="/emotion/history" className="focus-ring min-h-14 rounded-2xl bg-pointBlue px-5 py-4 text-center text-lg font-black text-white">
            마음 기록
          </Link>
          <Link href="/mission/history" className="focus-ring min-h-14 rounded-2xl bg-pointBlue px-5 py-4 text-center text-lg font-black text-white">
            미션 기록
          </Link>
          <Link href="/reward" className="focus-ring min-h-14 rounded-2xl bg-navy px-5 py-4 text-center text-lg font-black text-white">
            칭찬 보기
          </Link>
        </div>
      </div>
    </main>
  );
}
