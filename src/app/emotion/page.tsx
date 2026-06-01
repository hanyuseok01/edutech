"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProgressBar } from "@/components/common/ProgressBar";
import { RewardToast } from "@/components/common/RewardToast";
import { useStudentData } from "@/hooks/useStudentData";
import { routineItems, type EmotionLabel, type RoutineId } from "@/lib/studentData";

const emotions: Array<{ icon: string; label: EmotionLabel }> = [
  { icon: "😊", label: "좋아요" },
  { icon: "😐", label: "보통이에요" },
  { icon: "😟", label: "걱정돼요" },
  { icon: "😡", label: "화나요" }
];

export default function EmotionPage() {
  const { data, saveEmotion } = useStudentData();
  const [emotion, setEmotion] = useState<EmotionLabel>("좋아요");
  const [completed, setCompleted] = useState<RoutineId[]>([]);
  const [memo, setMemo] = useState("");
  const [saved, setSaved] = useState(false);

  const percent = Math.round((completed.length / routineItems.length) * 100);
  const todayRecord = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return data?.emotions.find((record) => record.date === today);
  }, [data]);

  const toggleRoutine = (id: RoutineId) => {
    setCompleted((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
    setSaved(false);
  };

  const handleSave = () => {
    saveEmotion({
      emotion,
      completedRoutineIds: completed,
      memo: memo || "오늘 마음을 기록했어요."
    });
    setSaved(true);
  };

  return (
    <main className="px-5 py-6 pb-32 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
          <p className="text-lg font-bold text-pointBlue">마음 기록하기</p>
          <h1 className="mt-2 text-4xl font-black text-navy">오늘 기분을 골라요</h1>
          <p className="mt-3 text-xl font-semibold leading-9 text-[#40516d]">
            고른 마음과 루틴이 저장돼요.
          </p>
        </section>

        <section className="rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe]">
          <h2 className="text-2xl font-black text-navy">오늘 마음</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {emotions.map((item) => {
              const selected = item.label === emotion;

              return (
                <button
                  key={item.label}
                  type="button"
                  aria-label={`${item.label} 기분 선택`}
                  aria-pressed={selected}
                  onClick={() => {
                    setEmotion(item.label);
                    setSaved(false);
                  }}
                  className={`focus-ring min-h-28 rounded-2xl p-4 text-center transition ${
                    selected ? "bg-pointBlue text-white shadow-lg shadow-blue-500/25" : "bg-skySoft text-navy"
                  }`}
                >
                  <span aria-hidden="true" className="block text-4xl">
                    {item.icon}
                  </span>
                  <span className="mt-2 block text-lg font-black">{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe]">
          <h2 className="text-2xl font-black text-navy">오늘 루틴</h2>
          <div className="mt-5 grid gap-3">
            {routineItems.map((item) => {
              const checked = completed.includes(item.id);

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`${item.label} ${checked ? "완료 취소" : "완료 체크"}`}
                  aria-pressed={checked}
                  onClick={() => toggleRoutine(item.id)}
                  className={`focus-ring flex min-h-16 items-center justify-between rounded-2xl px-5 py-4 text-left text-lg font-black transition ${
                    checked ? "scale-[1.01] bg-mint text-navy ring-2 ring-[#9ee7cf]" : "bg-skySoft text-[#40516d]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-2xl">
                    {checked ? "완료" : "체크"}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-6">
            <ProgressBar value={percent} label="오늘 루틴" />
          </div>
          {completed.length > 0 ? (
            <p className="mt-4 rounded-2xl bg-cream p-4 text-lg font-black text-navy">잘했어요!</p>
          ) : null}
        </section>

        <section className="rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe]">
          <label htmlFor="emotion-memo" className="text-2xl font-black text-navy">
            한 줄 메모
          </label>
          <input
            id="emotion-memo"
            value={memo}
            onChange={(event) => {
              setMemo(event.target.value);
              setSaved(false);
            }}
            placeholder="예: 버스 미션 성공"
            className="focus-ring mt-4 min-h-14 w-full rounded-2xl border-2 border-[#c8ddff] bg-white px-5 py-4 text-lg font-bold text-navy"
          />
          <button
            type="button"
            aria-label="오늘 마음 기록 저장하기"
            onClick={handleSave}
            className="focus-ring mt-5 min-h-16 w-full rounded-2xl bg-pointBlue px-5 py-4 text-xl font-black text-white shadow-lg shadow-blue-500/25"
          >
            저장하기
          </button>
          {saved ? <div className="mt-5"><RewardToast message="오늘도 하나 해냈어요!" /></div> : null}
          {todayRecord ? (
            <p className="mt-4 rounded-2xl bg-skySoft p-4 text-lg font-bold text-navy">
              오늘 저장됨: {todayRecord.emotion}, 루틴 {todayRecord.completedRoutines}개
            </p>
          ) : null}
        </section>

        <Link
          href="/emotion/history"
          aria-label="내 마음 기록 보기"
          className="focus-ring inline-flex min-h-16 w-full items-center justify-center rounded-2xl bg-navy px-6 py-4 text-xl font-black text-white"
        >
          내 마음 기록 보기
        </Link>
      </div>
    </main>
  );
}
