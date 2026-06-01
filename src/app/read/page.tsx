"use client";

import Link from "next/link";
import { useState } from "react";
import { ProgressBar } from "@/components/common/ProgressBar";
import { RewardToast } from "@/components/common/RewardToast";
import { useStudentData } from "@/hooks/useStudentData";

const sentences = [
  "오늘은 버스를 타고 도서관에 가요.",
  "먼저 정류장을 확인해요.",
  "내릴 곳이 나오면 버튼을 눌러요."
];
const keywords = ["버스", "도서관", "정류장"];

function highlight(sentence: string) {
  const parts = sentence.split(new RegExp(`(${keywords.join("|")})`, "g"));
  return parts.map((part, index) =>
    keywords.includes(part) ? (
      <mark key={`${part}-${index}`} className="rounded-xl bg-cream px-2 py-1 text-navy">
        {part}
      </mark>
    ) : (
      <span key={`${part}-${index}`}>{part}</span>
    )
  );
}

export default function ReadPage() {
  const { saveReading } = useStudentData();
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  const handleNext = () => {
    if (index < sentences.length - 1) {
      setIndex((current) => current + 1);
      return;
    }
    saveReading({
      storyTitle: "버스를 타고 도서관에 가요",
      completedSentences: sentences.length,
      keywords
    });
    setDone(true);
  };

  return (
    <main className="px-5 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl space-y-6">
        <section className="rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
          <h1 className="text-4xl font-black text-navy">쉬운 글 읽기</h1>
          <p className="mt-3 text-xl font-semibold text-[#40516d]">한 문장씩 천천히 읽어요.</p>
          <div className="mt-6">
            <ProgressBar value={done ? 100 : Math.round(((index + 1) / sentences.length) * 100)} label="읽기" />
          </div>
        </section>

        {!done ? (
          <section className="rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
            <p className="text-lg font-black text-pointBlue">문장 {index + 1}</p>
            <p className="mt-5 rounded-[28px] bg-skySoft p-6 text-3xl font-black leading-[1.6] text-navy">
              {highlight(sentences[index])}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {keywords.map((word) => (
                <span key={word} className="rounded-full bg-pointBlue px-5 py-3 text-lg font-black text-white">
                  {word}
                </span>
              ))}
            </div>
            <button
              type="button"
              aria-label="음성으로 다시 듣기"
              className="focus-ring mt-6 min-h-14 w-full rounded-2xl bg-cream px-5 py-4 text-lg font-black text-navy"
            >
              🔊 다시 듣기
            </button>
            <button
              type="button"
              aria-label="다음 문장 읽기"
              onClick={handleNext}
              className="focus-ring mt-4 min-h-16 w-full rounded-2xl bg-pointBlue px-6 py-4 text-xl font-black text-white"
            >
              {index === sentences.length - 1 ? "읽기 완료" : "다음 문장"}
            </button>
            <p className="mt-4 text-base font-bold text-[#60708a]">
              향후 TTS/STT 연결 가능
            </p>
          </section>
        ) : (
          <section className="space-y-5 rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
            <RewardToast message="읽기 별 스탬프를 받았어요!" />
            <Link
              href="/history"
              aria-label="읽기 기록 보기"
              className="focus-ring inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-navy px-5 py-4 text-lg font-black text-white"
            >
              기록 보기
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}
