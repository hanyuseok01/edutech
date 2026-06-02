"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SuccessStamp } from "@/components/common/SuccessStamp";
import { ClickableObject } from "@/components/three/ClickableObject";
import { LowPolyStudent } from "@/components/three/LowPolyStudent";
import { ThreeMissionCanvas } from "@/components/three/ThreeMissionCanvas";
import { ThreeMissionOverlay } from "@/components/three/ThreeMissionOverlay";
import { saveMiniMission } from "@/lib/missionStorage";

type Store3DStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;
type ProductId = "water" | "snack" | "gimbap" | "drink";

const products: Record<ProductId, { name: string; price: number; position: [number, number, number]; color: string }> = {
  water: { name: "물", price: 1000, position: [-1.8, 0.78, -1.45], color: "#60a5fa" },
  snack: { name: "과자", price: 1500, position: [-0.6, 0.78, -1.45], color: "#f97316" },
  gimbap: { name: "삼각김밥", price: 1800, position: [0.6, 0.78, -1.45], color: "#22c55e" },
  drink: { name: "음료", price: 1200, position: [1.8, 0.78, -1.45], color: "#a855f7" }
};

const copy: Record<Store3DStep, { title: string; mission: string; ai: string; hint: string }> = {
  1: {
    title: "편의점 도착",
    mission: "입구 앞에 서 있어요.",
    ai: "편의점에 도착했어요.",
    hint: "들어가기 버튼을 눌러요."
  },
  2: {
    title: "편의점 안",
    mission: "진열대를 찾아봐요.",
    ai: "필요한 물건을 찾아볼까요?",
    hint: "진열대로 가기 버튼을 눌러요."
  },
  3: {
    title: "진열대 이동",
    mission: "살 물건을 하나 골라보세요.",
    ai: "살 물건을 하나 골라보세요.",
    hint: "반짝이는 상품을 눌러요."
  },
  4: {
    title: "물건 선택",
    mission: "예산 3000원 안에서 골라요.",
    ai: "고른 물건과 가격을 확인해요.",
    hint: "예산 안이면 계산대로 갈 수 있어요."
  },
  5: {
    title: "계산대 이동",
    mission: "계산대로 이동했어요.",
    ai: "총 금액을 확인해요.",
    hint: "금액 선택하기 버튼을 눌러요."
  },
  6: {
    title: "금액 선택",
    mission: "낼 금액을 골라요.",
    ai: "충분한 금액을 골라보세요.",
    hint: "총 금액 이상을 골라요."
  },
  7: {
    title: "성공 완료",
    mission: "필요한 물건을 살 수 있게 되었어요.",
    ai: "정말 잘했어요!",
    hint: "성공했어요."
  }
};

function progress(step: Store3DStep) {
  return step === 1 ? 0 : Math.round(((step - 1) / 6) * 100);
}

function StoreExterior({ onDoorClick }: { onDoorClick: () => void }) {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 9]} />
        <meshStandardMaterial color="#dbeafe" />
      </mesh>
      <mesh position={[0, 1.25, -1.2]}>
        <boxGeometry args={[4.8, 2.5, 1.2]} />
        <meshStandardMaterial color="#fff7e8" />
      </mesh>
      <mesh position={[0, 2.55, -0.55]}>
        <boxGeometry args={[5.2, 0.42, 0.35]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.18} />
      </mesh>
      <ClickableObject active onClick={onDoorClick}>
        <mesh position={[0, 0.78, -0.55]}>
          <boxGeometry args={[1, 1.55, 0.1]} />
          <meshStandardMaterial color="#8ed8ff" />
        </mesh>
      </ClickableObject>
      <LowPolyStudent position={[0, 0, 1.25]} />
    </>
  );
}

function StoreInterior({
  step,
  selected,
  onProductClick,
  onCounterClick
}: {
  step: Store3DStep;
  selected: ProductId[];
  onProductClick: (id: ProductId) => void;
  onCounterClick: () => void;
}) {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[9, 8]} />
        <meshStandardMaterial color="#eef6ff" />
      </mesh>
      <mesh position={[0, 1.15, -1.9]}>
        <boxGeometry args={[4.8, 2.2, 0.3]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      {Object.entries(products).map(([id, product]) => (
        <ClickableObject key={id} active={step >= 3 && step <= 4} onClick={step >= 3 && step <= 4 ? () => onProductClick(id as ProductId) : undefined}>
          <group position={product.position}>
            <mesh>
              {id === "water" || id === "drink" ? <cylinderGeometry args={[0.17, 0.17, 0.55, 18]} /> : <boxGeometry args={[0.48, 0.48, 0.36]} />}
              <meshStandardMaterial color={product.color} emissive={selected.includes(id as ProductId) ? product.color : "#000000"} emissiveIntensity={selected.includes(id as ProductId) ? 0.6 : 0.05} />
            </mesh>
          </group>
        </ClickableObject>
      ))}
      <ClickableObject active={step >= 5} onClick={step >= 5 ? onCounterClick : undefined}>
        <mesh position={[2.65, 0.55, 1.15]}>
          <boxGeometry args={[1.7, 1.1, 1.1]} />
          <meshStandardMaterial color="#0b2a5b" emissive={step >= 5 ? "#3b82f6" : "#000000"} emissiveIntensity={step >= 5 ? 0.25 : 0} />
        </mesh>
      </ClickableObject>
      <LowPolyStudent position={step >= 5 ? [1.35, 0, 1.2] : [-2.25, 0, 1.35]} />
    </>
  );
}

export function Store3DMission() {
  const [step, setStep] = useState<Store3DStep>(1);
  const [selected, setSelected] = useState<ProductId[]>([]);
  const [aiMessage, setAiMessage] = useState(copy[1].ai);
  const [saved, setSaved] = useState(false);

  const total = useMemo(() => selected.reduce((sum, id) => sum + products[id].price, 0), [selected]);
  const overBudget = total > 3000;
  const current = copy[step];

  const moveTo = (next: Store3DStep) => {
    setStep(next);
    setAiMessage(copy[next].ai);
  };

  const toggle = (id: ProductId) => {
    setSelected((items) => (items.includes(id) ? items.filter((item) => item !== id) : [...items, id]));
    if (step < 4) moveTo(4);
  };

  const pay = (money: number) => {
    if (total === 0) {
      setAiMessage("먼저 물건을 골라보세요.");
      return;
    }
    if (money < total) {
      setAiMessage("조금 부족해요. 다시 골라볼까요?");
      return;
    }
    if (!saved) {
      saveMiniMission({ type: "store", title: "편의점 이용하기 3D 실험", steps: 7 });
      setSaved(true);
    }
    moveTo(7);
  };

  const reset = () => {
    setStep(1);
    setSelected([]);
    setAiMessage(copy[1].ai);
  };

  const cta = useMemo(() => {
    if (step === 1) return { label: "들어가기", action: () => moveTo(2) };
    if (step === 2) return { label: "진열대로 가기", action: () => moveTo(3) };
    if (step === 4 && selected.length > 0 && !overBudget) return { label: "계산대로 가기", action: () => moveTo(5) };
    if (step === 5) return { label: "금액 선택하기", action: () => moveTo(6) };
    return null;
  }, [step, selected.length, overBudget]);

  if (step === 7) {
    return (
      <section className="rounded-[34px] bg-gradient-to-br from-[#fff7e8] via-[#e8fff5] to-[#eaf4ff] p-6 text-center shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
        <SuccessStamp label="잘했어요!" />
        <div className="mx-auto mt-5 h-40 w-40">
          <ThreeMissionCanvas camera={{ position: [0, 3.2, 5], fov: 45 }}>
            <LowPolyStudent position={[0, 0, 0]} happy />
          </ThreeMissionCanvas>
        </div>
        <h2 className="mt-6 text-3xl font-black text-navy">필요한 물건을 살 수 있게 되었어요.</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button type="button" aria-label="편의점 3D 다시 연습하기" onClick={reset} className="focus-ring min-h-14 rounded-2xl bg-white px-5 py-4 text-lg font-black text-pointBlue">
            다시 연습하기
          </button>
          <Link href="/mission" className="focus-ring inline-flex min-h-14 items-center justify-center rounded-2xl bg-navy px-5 py-4 text-lg font-black text-white">
            우리 동네 연습으로
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="relative">
      <ThreeMissionCanvas camera={{ position: step === 1 ? [0, 3.8, 6.8] : [0, 4.1, 6.2], fov: 47 }}>
        {step === 1 ? (
          <StoreExterior onDoorClick={() => moveTo(2)} />
        ) : (
          <StoreInterior step={step} selected={selected} onProductClick={toggle} onCounterClick={() => step >= 5 && moveTo(6)} />
        )}
      </ThreeMissionCanvas>
      <ThreeMissionOverlay
        title={current.title}
        step={step}
        total={7}
        progress={progress(step)}
        mission={current.mission}
        aiMessage={aiMessage}
        hint={current.hint}
        ctaLabel={cta?.label}
        onCta={cta?.action}
        onHint={() => setAiMessage(current.hint)}
      >
        {step >= 4 ? (
          <div className="mx-auto max-w-xl rounded-2xl bg-white/96 p-3 shadow-soft ring-1 ring-[#dbeafe]">
            <p className={`text-center text-base font-black ${overBudget ? "text-[#dc4c64]" : "text-navy"}`}>
              선택 {selected.map((id) => products[id].name).join(", ") || "없음"} / 합계 {total.toLocaleString()}원
            </p>
            {overBudget ? <p className="mt-1 text-center text-sm font-bold text-[#dc4c64]">돈이 조금 부족해요. 하나를 빼볼까요?</p> : null}
            {step === 6 ? (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[1000, 2000, 3000, 4000].map((money) => (
                  <button key={money} type="button" aria-label={`${money}원 내기`} onClick={() => pay(money)} className="focus-ring min-h-12 rounded-2xl bg-pointBlue px-3 py-2 text-base font-black text-white">
                    {money.toLocaleString()}원
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </ThreeMissionOverlay>
    </section>
  );
}
