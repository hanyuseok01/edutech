"use client";

import Link from "next/link";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Group } from "three";
import { SuccessStamp } from "@/components/common/SuccessStamp";
import { BusStopObject } from "@/components/three/BusStopObject";
import { ClickableObject } from "@/components/three/ClickableObject";
import { LowPolyBus } from "@/components/three/LowPolyBus";
import { LowPolyStudent } from "@/components/three/LowPolyStudent";
import { StopBellObject } from "@/components/three/StopBellObject";
import { ThreeMissionCanvas } from "@/components/three/ThreeMissionCanvas";
import { ThreeMissionOverlay } from "@/components/three/ThreeMissionOverlay";
import { saveMiniMission } from "@/lib/missionStorage";

type Bus3DStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const copy: Record<Bus3DStep, { title: string; mission: string; ai: string; hint: string }> = {
  1: {
    title: "출발하기",
    mission: "3D 길에서 버스 정류장을 찾아봐요.",
    ai: "준비되면 출발해요.",
    hint: "출발하기 버튼을 눌러 시작해요."
  },
  2: {
    title: "정류장 찾기",
    mission: "파란 정류장을 눌러보세요.",
    ai: "파란 정류장을 찾아보세요.",
    hint: "파란 지붕과 표지판이 있는 곳이에요."
  },
  3: {
    title: "버스 기다리기",
    mission: "버스가 가까이 오고 있어요.",
    ai: "좋아요. 버스가 도착했어요.",
    hint: "앞으로 온 파란 버스를 눌러보세요."
  },
  4: {
    title: "버스 탑승하기",
    mission: "버스가 멈췄어요. 천천히 타요.",
    ai: "문이 열리면 차례대로 타요.",
    hint: "탑승하기 버튼을 눌러요."
  },
  5: {
    title: "버스 안",
    mission: "안내 방송을 들어요.",
    ai: "내릴 곳이 나오면 하차벨을 눌러요.",
    hint: "안내 방송 듣기 버튼을 눌러요."
  },
  6: {
    title: "하차벨 누르기",
    mission: "빨간 하차벨을 눌러보세요.",
    ai: "빨간 하차벨을 눌러보세요.",
    hint: "반짝이는 빨간 버튼이에요."
  },
  7: {
    title: "성공 완료",
    mission: "혼자서도 버스를 탈 수 있게 되었어요.",
    ai: "정말 잘했어요!",
    hint: "성공했어요."
  }
};

function progress(step: Bus3DStep) {
  return step === 1 ? 0 : Math.round(((step - 1) / 6) * 100);
}

function RoadScene({
  step,
  onStopClick,
  onBusClick
}: {
  step: Bus3DStep;
  onStopClick: () => void;
  onBusClick: () => void;
}) {
  const busRef = useRef<Group>(null);
  const startTime = useRef(0);

  useFrame((state) => {
    if (!busRef.current) return;
    if (step === 3) {
      if (startTime.current === 0) startTime.current = state.clock.elapsedTime;
      const elapsed = state.clock.elapsedTime - startTime.current;
      const t = Math.min(1, elapsed / 2.1);
      busRef.current.position.z = 5.2 - t * 5.55;
      busRef.current.position.y = Math.sin(elapsed * 8) * 0.015;
      return;
    }
    startTime.current = 0;
    busRef.current.position.z = step === 4 ? -0.35 : 5.2;
    busRef.current.position.y = 0;
  });

  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0]}>
        <planeGeometry args={[12, 16]} />
        <meshStandardMaterial color="#8ea3b7" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[2.7, 16]} />
        <meshStandardMaterial color="#56616f" />
      </mesh>
      {[-0.25, 0.25].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.015, 0]}>
          <planeGeometry args={[0.07, 0.75]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>
      ))}
      {[-4.25, -3.15, 3.15, 4.25].map((x, index) => (
        <mesh key={x} position={[x, 0.45, -2.2 + index * 1.3]}>
          <boxGeometry args={[0.9, 0.9, 0.9]} />
          <meshStandardMaterial color={index % 2 === 0 ? "#dbeafe" : "#fff7e8"} />
        </mesh>
      ))}
      <ClickableObject active={step === 2} onClick={step === 2 ? onStopClick : undefined}>
        <BusStopObject position={[2.75, 0, -1.45]} active={step === 2} />
      </ClickableObject>
      <LowPolyStudent position={step >= 2 ? [2.05, 0, -0.75] : [-1.55, 0, 2.05]} />
      {step >= 3 ? (
        <group ref={busRef} position={[0, 0, step === 4 ? -0.35 : 5.2]}>
          <ClickableObject active={step === 3 || step === 4} onClick={step === 3 ? onBusClick : undefined}>
            <LowPolyBus active={step === 3 || step === 4} />
          </ClickableObject>
        </group>
      ) : null}
    </>
  );
}

function BusInteriorScene({ step, onBellClick }: { step: Bus3DStep; onBellClick: () => void }) {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[7.5, 7.5]} />
        <meshStandardMaterial color="#dbeafe" />
      </mesh>
      <mesh position={[0, 2.35, -2.55]}>
        <boxGeometry args={[7.4, 0.18, 0.22]} />
        <meshStandardMaterial color="#facc15" />
      </mesh>
      {[-2.4, -1.2, 1.2, 2.4].map((x) => (
        <mesh key={x} position={[x, 0.55, -0.8]}>
          <boxGeometry args={[0.72, 0.82, 0.72]} />
          <meshStandardMaterial color="#2f80ed" />
        </mesh>
      ))}
      {[-2.8, 2.8].map((x) => (
        <mesh key={x} position={[x, 1.2, 0.35]}>
          <cylinderGeometry args={[0.04, 0.04, 2.4, 12]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>
      ))}
      <ClickableObject active={step === 6} onClick={step === 6 ? onBellClick : undefined}>
        <StopBellObject position={[2.75, 1.35, -1.8]} active={step === 6} />
      </ClickableObject>
      <LowPolyStudent position={[-1.85, 0, 1.4]} />
    </>
  );
}

export function Bus3DMission() {
  const [step, setStep] = useState<Bus3DStep>(1);
  const [aiMessage, setAiMessage] = useState(copy[1].ai);
  const [heard, setHeard] = useState(false);
  const [saved, setSaved] = useState(false);

  const current = copy[step];

  const moveTo = (next: Bus3DStep) => {
    setStep(next);
    setAiMessage(copy[next].ai);
    if (next !== 5) setHeard(false);
  };

  const listen = () => {
    setHeard(true);
    setAiMessage("다음 정류장은 도서관입니다.");
  };

  const finish = () => {
    if (!saved) {
      saveMiniMission({ type: "bus", title: "버스 타기 3D 실험", steps: 7 });
      setSaved(true);
    }
    moveTo(7);
  };

  const reset = () => {
    setStep(1);
    setHeard(false);
    setAiMessage(copy[1].ai);
  };

  useEffect(() => {
    if (step === 3) {
      const timer = window.setTimeout(() => setAiMessage("버스가 도착했어요. 버스를 눌러보세요."), 1900);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [step]);

  const cta = useMemo(() => {
    if (step === 1) return { label: "출발하기", action: () => moveTo(2) };
    if (step === 4) return { label: "탑승하기", action: () => moveTo(5) };
    if (step === 5) return { label: heard ? "다음 단계로 가기" : "안내 방송 듣기", action: () => (heard ? moveTo(6) : listen()) };
    return null;
  }, [step, heard]);

  if (step === 7) {
    return (
      <section className="rounded-[34px] bg-gradient-to-br from-[#fff7e8] via-[#e8fff5] to-[#eaf4ff] p-6 text-center shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
        <SuccessStamp label="잘했어요!" />
        <div className="mx-auto mt-5 h-40 w-40">
          <ThreeMissionCanvas camera={{ position: [0, 3.2, 5], fov: 45 }}>
            <LowPolyStudent position={[0, 0, 0]} happy />
          </ThreeMissionCanvas>
        </div>
        <h2 className="mt-6 text-3xl font-black text-navy">혼자서도 버스를 탈 수 있게 되었어요.</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button type="button" aria-label="버스 3D 다시 연습하기" onClick={reset} className="focus-ring min-h-14 rounded-2xl bg-white px-5 py-4 text-lg font-black text-pointBlue">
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
      <ThreeMissionCanvas camera={{ position: step >= 5 ? [0, 3.4, 5.3] : [0, 5.4, 8.8], fov: step >= 5 ? 48 : 45 }}>
        {step >= 5 ? (
          <BusInteriorScene step={step} onBellClick={finish} />
        ) : (
          <RoadScene step={step} onStopClick={() => moveTo(3)} onBusClick={() => moveTo(4)} />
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
        {heard && step === 5 ? (
          <p className="mx-auto max-w-sm rounded-2xl bg-white/96 px-4 py-3 text-center text-lg font-black text-navy shadow-soft ring-1 ring-[#dbeafe]">
            다음 정류장은 도서관입니다.
          </p>
        ) : null}
      </ThreeMissionOverlay>
    </section>
  );
}
