"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { RewardToast } from "@/components/common/RewardToast";
import { SafeImage } from "@/components/common/SafeImage";
import { useStudentData } from "@/hooks/useStudentData";
import { assetPaths } from "@/lib/assets";

type FeedbackType = "good" | "soft" | "caution";

type ChatOption = {
  text: string;
  type: FeedbackType;
  label: string;
  feedback: string;
};

const tone: Record<FeedbackType, string> = {
  good: "bg-mint text-navy ring-[#9ee7cf]",
  soft: "bg-cream text-navy ring-[#ffd98c]",
  caution: "bg-blush text-navy ring-[#ffc4ce]"
};

const steps: Array<{
  situation: string;
  question: string;
  options: ChatOption[];
}> = [
  {
    situation: "친구가 속상해 보여요.",
    question: "뭐라고 말하면 좋을까요?",
    options: [
      {
        text: "괜찮아? 내가 도와줄까?",
        type: "good",
        label: "좋은 표현",
        feedback: "친구가 안심할 수 있는 따뜻한 말이에요."
      },
      {
        text: "왜 그래?",
        type: "soft",
        label: "조금 더 부드럽게",
        feedback: "물어보는 말도 좋아요. 앞에 걱정하는 말을 붙이면 더 편해져요."
      },
      {
        text: "몰라.",
        type: "caution",
        label: "다시 생각해보기",
        feedback: "친구가 혼자라고 느낄 수 있어요. 짧게라도 괜찮은지 물어볼까요?"
      }
    ]
  },
  {
    situation: "친구가 혼자 앉아 있어요.",
    question: "같이 하고 싶을 때 어떻게 말할까요?",
    options: [
      {
        text: "같이 해도 될까?",
        type: "good",
        label: "좋은 표현",
        feedback: "상대의 마음을 물어보는 좋은 말이에요."
      },
      {
        text: "나도 할래.",
        type: "soft",
        label: "조금 더 부드럽게",
        feedback: "내 마음을 말했어요. 친구에게 괜찮은지도 물어보면 더 좋아요."
      },
      {
        text: "비켜.",
        type: "caution",
        label: "다시 생각해보기",
        feedback: "친구가 놀랄 수 있어요. 천천히 부탁하는 말로 바꿔봐요."
      }
    ]
  }
];

export default function ChatPage() {
  const { saveChat } = useStudentData();
  const [step, setStep] = useState(0);
  const [selectedReplies, setSelectedReplies] = useState<string[]>([]);
  const [selected, setSelected] = useState<ChatOption | null>(null);
  const [done, setDone] = useState(false);

  const current = steps[step];
  const aiImage = useMemo(() => {
    if (!selected) return assetPaths.aiRobotThinking;
    return selected.type === "good" ? assetPaths.aiRobotNice : assetPaths.aiRobotThinking;
  }, [selected]);

  const choose = (reply: ChatOption) => {
    setSelected(reply);
    setSelectedReplies((items) => [...items, reply.text]);
  };

  const next = () => {
    if (step < steps.length - 1) {
      setStep((currentStep) => currentStep + 1);
      setSelected(null);
      return;
    }

    saveChat({
      scenario: "친구 마음 살피기",
      selectedReplies,
      feedback: "상황에 맞는 말을 천천히 연습했어요."
    });
    setDone(true);
  };

  return (
    <main className="px-5 py-6 pb-32 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <section className="grid gap-5 rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8 md:grid-cols-[12rem_1fr] md:items-center">
          <div className="relative mx-auto h-44 w-36 md:h-52 md:w-44">
            <SafeImage src={aiImage} alt="AI 친구" fill priority sizes="200px" className="game-float object-contain" fallbackLabel="AI" />
          </div>
          <div>
            <p className="text-lg font-black text-pointBlue">AI 친구와 대화</p>
            <h1 className="mt-2 text-4xl font-black text-navy">친구에게 말하는 연습</h1>
            <p className="mt-3 text-xl font-semibold leading-9 text-[#40516d]">좋은 말도, 조금 어려운 말도 천천히 바꿔봐요.</p>
          </div>
        </section>

        {!done ? (
          <section className="rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
            <div className="rounded-[24px] rounded-tl-md bg-mint p-5 text-xl font-black leading-9 text-navy">
              AI 친구: "{current.situation} {current.question}"
            </div>
            <div className="mt-5 grid gap-3">
              {current.options.map((reply) => (
                <button
                  key={reply.text}
                  type="button"
                  aria-label={`${reply.text} 선택하기`}
                  aria-pressed={selected?.text === reply.text}
                  onClick={() => choose(reply)}
                  className={`focus-ring min-h-16 rounded-2xl border-2 px-5 py-4 text-left text-lg font-black text-navy transition hover:scale-[1.01] ${
                    selected?.text === reply.text ? `${tone[reply.type]} border-transparent ring-4` : "border-[#c8ddff] bg-white hover:bg-skySoft"
                  }`}
                >
                  "{reply.text}"
                </button>
              ))}
            </div>
            {selected ? (
              <div className={`mt-5 rounded-2xl p-5 text-lg font-black leading-8 ring-2 ${tone[selected.type]}`}>
                <p className="text-base font-black text-pointBlue">{selected.label}</p>
                <p className="mt-2">{selected.feedback}</p>
                <button
                  type="button"
                  aria-label="다음 대화로 가기"
                  onClick={next}
                  className="focus-ring mt-4 min-h-14 w-full rounded-2xl bg-pointBlue px-5 py-4 text-lg font-black text-white"
                >
                  {step === steps.length - 1 ? "연습 마치기" : "다음"}
                </button>
              </div>
            ) : null}
          </section>
        ) : (
          <section className="space-y-5 rounded-[32px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
            <RewardToast message="대화 연습을 해냈어요!" />
            <Link
              href="/history"
              aria-label="대화 기록 보기"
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
