"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SuccessStamp } from "@/components/common/SuccessStamp";
import { AIHelperBar } from "@/components/mission/AIHelperBar";
import { CharacterLayer } from "@/components/mission/CharacterLayer";
import { MissionInstructionCard } from "@/components/mission/MissionInstructionCard";
import { MissionLayout } from "@/components/mission/MissionLayout";
import { MissionStage } from "@/components/mission/MissionStage";
import { useStudentData } from "@/hooks/useStudentData";
import { assetPaths } from "@/lib/assets";
import { saveMiniMission } from "@/lib/missionStorage";

type StoreStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
};

const TOTAL_STEPS = 7;
const budget = 3000;

const products: Product[] = [
  { id: "water", name: "물", price: 1000, category: "음료" },
  { id: "snack", name: "과자", price: 1500, category: "간식" },
  { id: "gimbap", name: "삼각김밥", price: 1800, category: "식사" },
  { id: "drink", name: "음료", price: 1200, category: "음료" }
];

const copy: Record<StoreStep, { title: string; mission: string; ai: string; hint: string }> = {
  1: {
    title: "편의점 도착",
    mission: "편의점 입구를 확인해요.",
    ai: "편의점에 도착했어요. 천천히 들어가요.",
    hint: "들어가기 버튼을 눌러요."
  },
  2: {
    title: "편의점 내부",
    mission: "진열대로 이동해볼까요?",
    ai: "물건이 있는 진열대를 찾아봐요.",
    hint: "진열대로 가기 버튼을 눌러요."
  },
  3: {
    title: "진열대 보기",
    mission: "필요한 물건을 골라요.",
    ai: "예산은 3000원이에요. 필요한 물건을 골라봐요.",
    hint: "물건 카드를 눌러 선택해요."
  },
  4: {
    title: "물건 선택",
    mission: "고른 물건과 가격을 확인해요.",
    ai: "가격을 함께 확인해볼까요?",
    hint: "가격 확인하기 버튼을 눌러요."
  },
  5: {
    title: "계산대로 이동",
    mission: "계산할 준비를 해요.",
    ai: "계산대로 천천히 이동해요.",
    hint: "계산대로 가기 버튼을 눌러요."
  },
  6: {
    title: "금액 계산",
    mission: "예산 안에서 계산해요.",
    ai: "돈이 충분한지 확인하고 결제해요.",
    hint: "금액이 3000원 안이면 결제할 수 있어요."
  },
  7: {
    title: "해냈어요!",
    mission: "편의점 이용 연습을 마쳤어요.",
    ai: "정말 잘했어요!",
    hint: "편의점 연습을 끝까지 해냈어요."
  }
};

function progressFor(step: StoreStep) {
  if (step === 1) return 0;
  return Math.round(((step - 1) / (TOTAL_STEPS - 1)) * 100);
}

function backgroundFor(step: StoreStep) {
  if (step === 1) return assetPaths.storeOutside;
  if (step === 2 || step === 5 || step === 6) return assetPaths.storeInside;
  return assetPaths.storeShelf;
}

export default function StoreMissionPage() {
  const { saveMission } = useStudentData();
  const [step, setStep] = useState<StoreStep>(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [aiMessage, setAiMessage] = useState(copy[1].ai);
  const [hintToast, setHintToast] = useState("");
  const [saved, setSaved] = useState(false);

  const selectedProducts = useMemo(() => products.filter((product) => selectedIds.includes(product.id)), [selectedIds]);
  const total = selectedProducts.reduce((sum, product) => sum + product.price, 0);
  const overBudget = total > budget;

  const moveTo = (next: StoreStep) => {
    setStep(next);
    setAiMessage(copy[next].ai);
    setHintToast("");
  };

  const showHint = (message = copy[step].hint) => {
    setAiMessage(message);
    setHintToast(message);
    window.setTimeout(() => setHintToast(""), 2400);
  };

  const toggleProduct = (id: string) => {
    setSelectedIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  const pay = () => {
    if (selectedProducts.length === 0) {
      showHint("먼저 물건을 하나 골라보세요.");
      return;
    }
    if (overBudget) {
      showHint("돈이 조금 부족해요. 하나를 빼볼까요?");
      return;
    }

    if (!saved) {
      saveMission({
        missionId: "store",
        missionTitle: "편의점 이용하기",
        completedSteps: 7,
        totalSteps: 7,
        rewardBadge: "편의점 계산 성공!"
      });
      saveMiniMission({ type: "store", title: "편의점 이용하기", steps: 7 });
      setSaved(true);
    }
    moveTo(7);
  };

  const restart = () => {
    setStep(1);
    setSelectedIds([]);
    setAiMessage(copy[1].ai);
    setHintToast("");
    setSaved(false);
  };

  if (step === 7) {
    return (
      <MissionLayout eyebrow="교육용 미니 게임" title="편의점 이용하기" progressLabel="완료" progress={100}>
        <section className="relative overflow-hidden rounded-[34px] bg-gradient-to-br from-[#fff7e8] via-[#e8fff5] to-[#eaf4ff] p-6 text-center shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-center">
            <div className="relative mx-auto h-80 w-60 sm:h-[28rem] sm:w-80">
              <CharacterLayer type="studentHappy" alt="기뻐하는 학생" motion="happy" className="absolute inset-0" priority />
            </div>
            <div>
              <SuccessStamp label="성공!" />
              <h2 className="mt-6 text-3xl font-black leading-tight text-navy sm:text-5xl">예산 안에서 계산했어요.</h2>
              <p className="mt-4 text-xl font-bold leading-9 text-[#40516d]">편의점 이용 기록이 저장되었어요.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button type="button" aria-label="편의점 다시 연습하기" onClick={restart} className="focus-ring min-h-14 rounded-2xl bg-white px-5 py-4 text-lg font-black text-pointBlue shadow-sm hover:bg-skySoft">
                  다시 연습하기
                </button>
                <Link href="/mission" aria-label="우리 동네 연습으로 돌아가기" className="focus-ring inline-flex min-h-14 items-center justify-center rounded-2xl bg-navy px-5 py-4 text-lg font-black text-white">
                  우리 동네 연습으로
                </Link>
              </div>
            </div>
          </div>
        </section>
      </MissionLayout>
    );
  }

  return (
    <MissionLayout eyebrow="교육용 미니 게임" title="편의점 이용하기" progressLabel={`STEP ${step}`} progress={progressFor(step)}>
      <MissionStage backgroundSrc={backgroundFor(step)} backgroundAlt="편의점 이용하기 배경" onMiss={step >= 3 ? () => showHint() : undefined}>
        <div className="absolute left-4 right-4 top-4 z-[40] sm:left-5 sm:right-auto sm:w-[24rem]">
          <MissionInstructionCard step={step} total={TOTAL_STEPS} title={copy[step].title} mission={copy[step].mission} />
        </div>

        {hintToast ? (
          <div className="absolute left-4 right-4 top-[8.8rem] z-[100] rounded-2xl bg-white/95 px-4 py-3 text-center text-base font-black text-pointBlue shadow-soft ring-2 ring-pointBlue/25 sm:left-1/2 sm:right-auto sm:top-5 sm:w-[24rem] sm:-translate-x-1/2">
            {hintToast}
          </div>
        ) : null}

        {step <= 2 ? (
          <CharacterLayer
            type={step === 1 ? "studentSideWalk" : "studentThinking"}
            alt="편의점 앞 학생"
            motion={step === 1 ? "walk" : "idle"}
            className="absolute bottom-[7rem] left-[47%] z-[22] h-48 w-40 -translate-x-1/2 sm:bottom-[6.4rem] sm:left-[38%] sm:h-64 sm:w-52"
            priority
          />
        ) : null}

        {step <= 2 ? (
          <button
            type="button"
            aria-label={step === 1 ? "편의점 들어가기" : "진열대로 이동하기"}
            onClick={() => moveTo((step + 1) as StoreStep)}
            className="focus-ring object-glow absolute bottom-[16rem] left-1/2 z-[45] min-h-16 w-[min(22rem,calc(100%-2rem))] -translate-x-1/2 rounded-3xl bg-pointBlue px-8 py-5 text-2xl font-black text-white shadow-lg shadow-blue-500/25 transition hover:scale-[1.03] active:scale-95 sm:bottom-[12rem]"
          >
            {step === 1 ? "들어가기" : "진열대로 가기"}
          </button>
        ) : null}

        {step >= 3 ? (
          <section className="absolute bottom-[9.5rem] left-4 right-4 z-[40] rounded-[28px] bg-white/96 p-4 shadow-[0_18px_54px_rgba(11,42,91,0.22)] ring-1 ring-[#dbeafe] backdrop-blur sm:bottom-[8rem] sm:left-8 sm:right-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-2xl font-black text-navy">물건 고르기</h3>
                <p className={`mt-1 text-lg font-black ${overBudget ? "text-[#dc4c64]" : "text-pointBlue"}`}>
                  합계 {total.toLocaleString()}원 / 예산 {budget.toLocaleString()}원
                </p>
              </div>
              <button
                type="button"
                aria-label="가격 확인하기"
                onClick={() => moveTo(4)}
                className="focus-ring min-h-12 rounded-2xl bg-skySoft px-5 py-3 text-base font-black text-pointBlue"
              >
                가격 확인
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {products.map((product) => {
                const selected = selectedIds.includes(product.id);
                return (
                  <button
                    key={product.id}
                    type="button"
                    aria-label={`${product.name} 선택`}
                    aria-pressed={selected}
                    onClick={() => toggleProduct(product.id)}
                    className={`focus-ring min-h-28 rounded-2xl p-4 text-left transition hover:scale-[1.02] ${
                      selected ? "bg-mint ring-4 ring-pointBlue/45" : "bg-skySoft ring-1 ring-[#dbeafe]"
                    }`}
                  >
                    <span className="block text-sm font-black text-pointBlue">{product.category}</span>
                    <span className="mt-1 block text-2xl font-black text-navy">{product.name}</span>
                    <span className="mt-2 block text-lg font-black text-pointBlue">{product.price.toLocaleString()}원</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 min-h-12">
              {overBudget ? (
                <p className="rounded-2xl bg-blush p-3 text-base font-black text-navy">
                  돈이 조금 부족해요. 하나를 빼볼까요?
                </p>
              ) : selectedProducts.length > 0 ? (
                <p className="rounded-2xl bg-mint p-3 text-base font-black text-navy">
                  예산 안에 있어요. 계산할 수 있어요.
                </p>
              ) : (
                <p className="rounded-2xl bg-cream p-3 text-base font-black text-navy">
                  필요한 물건을 눌러보세요.
                </p>
              )}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                aria-label="계산대로 이동하기"
                onClick={() => moveTo(5)}
                className="focus-ring min-h-14 rounded-2xl bg-cream px-5 py-4 text-lg font-black text-navy"
              >
                계산대로 이동
              </button>
              <button
                type="button"
                aria-label="결제하기"
                onClick={pay}
                className="focus-ring min-h-14 rounded-2xl bg-pointBlue px-5 py-4 text-lg font-black text-white"
              >
                결제하기
              </button>
            </div>
          </section>
        ) : null}

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-[50] sm:bottom-4 sm:left-4 sm:right-4">
          <AIHelperBar message={aiMessage} onHint={() => showHint()} />
        </div>
      </MissionStage>
    </MissionLayout>
  );
}
