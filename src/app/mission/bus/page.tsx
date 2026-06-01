"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { SuccessStamp } from "@/components/common/SuccessStamp";
import { AIHelperBar } from "@/components/mission/AIHelperBar";
import { CharacterLayer } from "@/components/mission/CharacterLayer";
import { InteractionObject } from "@/components/mission/InteractionObject";
import { MissionInstructionCard } from "@/components/mission/MissionInstructionCard";
import { MissionLayout } from "@/components/mission/MissionLayout";
import { MissionStage } from "@/components/mission/MissionStage";
import { useStudentData } from "@/hooks/useStudentData";
import { assetPaths } from "@/lib/assets";
import { saveMiniMission } from "@/lib/missionStorage";

type StepId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const TOTAL_STEPS = 7;

const stepCopy: Record<StepId, { title: string; mission: string; ai: string; hint: string }> = {
  1: {
    title: "출발하기",
    mission: "버스 정류장을 찾아볼까요?",
    ai: "준비되면 출발해요.",
    hint: "출발하기 버튼을 눌러 시작해요."
  },
  2: {
    title: "정류장 찾기",
    mission: "오른쪽 버스 정류장 자리를 눌러보세요.",
    ai: "정류장이 있는 곳을 찾아보세요.",
    hint: "오른쪽에 있는 버스 정류장 공간을 눌러보세요."
  },
  3: {
    title: "버스 기다리기",
    mission: "버스가 정류장으로 오고 있어요. 버스를 눌러보세요.",
    ai: "좋아요. 버스가 오고 있어요.",
    hint: "도로 중앙에서 다가오는 버스를 눌러보세요."
  },
  4: {
    title: "버스 탑승하기",
    mission: "버스가 멈췄어요. 천천히 타볼까요?",
    ai: "차례대로 천천히 타요.",
    hint: "탑승하기 버튼을 눌러 버스 안으로 들어가요."
  },
  5: {
    title: "버스 안에 탔어요",
    mission: "내릴 곳을 잘 들어보세요.",
    ai: "내릴 곳이 나오면 하차벨을 눌러요.",
    hint: "안내 방송을 듣고 내릴 곳을 확인해요."
  },
  6: {
    title: "하차벨 누르기",
    mission: "내릴 곳이 나오면 빨간 하차벨을 눌러요.",
    ai: "빨간 하차벨을 눌러보세요.",
    hint: "빨간 하차벨을 크게 눌러보세요."
  },
  7: {
    title: "해냈어요!",
    mission: "혼자서도 버스를 탈 수 있게 되었어요.",
    ai: "정말 잘했어요!",
    hint: "미션을 끝까지 해냈어요."
  }
};

function progressFor(step: StepId) {
  if (step === 1) return 0;
  return Math.round(((step - 1) / (TOTAL_STEPS - 1)) * 100);
}

function backgroundFor(step: StepId) {
  if (step === 2 || step === 3 || step === 4) return assetPaths.busStation;
  if (step === 1) return assetPaths.street;
  return assetPaths.busInside;
}

export default function BusMissionPage() {
  const { saveMission } = useStudentData();
  const [step, setStep] = useState<StepId>(1);
  const [aiMessage, setAiMessage] = useState(stepCopy[1].ai);
  const [hintToast, setHintToast] = useState("");
  const [announcementHeard, setAnnouncementHeard] = useState(false);
  const [bellPressed, setBellPressed] = useState(false);
  const [saved, setSaved] = useState(false);

  const copy = stepCopy[step];
  const progress = progressFor(step);

  const studentClassName = useMemo(() => {
    if (step === 1) {
      return "absolute bottom-[7.25rem] left-1/2 z-[20] h-56 w-44 -translate-x-1/2 sm:bottom-[6.75rem] sm:left-[42%] sm:h-72 sm:w-56";
    }
    if (step === 2) {
      return "absolute bottom-[7rem] right-[22%] z-[20] h-48 w-40 sm:bottom-[6.5rem] sm:right-[24%] sm:h-64 sm:w-52";
    }
    if (step === 3) {
      return "absolute bottom-[7rem] right-[4%] z-[32] h-44 w-36 sm:bottom-[6.5rem] sm:right-[8%] sm:h-60 sm:w-48";
    }
    if (step === 4) {
      return "absolute bottom-[7rem] right-[30%] z-[32] h-44 w-36 sm:bottom-[6.4rem] sm:right-[34%] sm:h-60 sm:w-48";
    }
    return "";
  }, [step]);

  const moveTo = (next: StepId) => {
    setStep(next);
    setAiMessage(stepCopy[next].ai);
    setHintToast("");
    if (next !== 5) setAnnouncementHeard(false);
  };

  const showHint = (message = stepCopy[step].hint) => {
    setAiMessage(message);
    setHintToast(message);
  };

  useEffect(() => {
    if (!hintToast) return;
    const timer = window.setTimeout(() => setHintToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [hintToast]);

  const completeMission = () => {
    if (bellPressed) return;
    setBellPressed(true);
    setAiMessage("잘했어요! 이제 내릴 준비가 되었어요!");

    window.setTimeout(() => {
      if (!saved) {
        saveMission({
          missionId: "bus",
          missionTitle: "버스 타기 연습",
          completedSteps: 7,
          totalSteps: 7,
          rewardBadge: "첫 버스 미션 성공!"
        });
        saveMiniMission({
          type: "bus",
          title: "버스 타기 연습",
          steps: 7
        });
        setSaved(true);
      }
      moveTo(7);
    }, 650);
  };

  const restart = () => {
    setStep(1);
    setAiMessage(stepCopy[1].ai);
    setHintToast("");
    setAnnouncementHeard(false);
    setBellPressed(false);
    setSaved(false);
  };

  if (step === 7) {
    return (
      <MissionLayout eyebrow="교육용 미니 게임" title="버스 타기 미션" progressLabel="완료" progress={100}>
        <section className="relative overflow-hidden rounded-[34px] bg-gradient-to-br from-[#fff7e8] via-[#e8fff5] to-[#eaf4ff] p-6 text-center shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
          <div className="pointer-events-none absolute inset-0 success-sparkles" />
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-center">
            <div className="relative mx-auto h-80 w-60 sm:h-[28rem] sm:w-80">
              <CharacterLayer type="studentHappy" alt="기뻐하는 학생" motion="happy" className="absolute inset-0" priority />
            </div>
            <div className="relative z-10">
              <SuccessStamp label="잘했어요!" />
              <h2 className="mt-6 text-3xl font-black leading-tight text-navy sm:text-5xl">
                혼자서도 버스를 탈 수 있게 되었어요.
              </h2>
              <p className="mt-4 text-xl font-bold leading-9 text-[#40516d]">
                성공 스탬프가 기록되었어요.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  aria-label="다시 연습하기"
                  onClick={restart}
                  className="focus-ring min-h-14 rounded-2xl bg-white px-5 py-4 text-lg font-black text-pointBlue shadow-sm hover:bg-skySoft"
                >
                  다시 연습하기
                </button>
                <Link
                  href="/mission"
                  aria-label="우리 동네 연습으로 돌아가기"
                  className="focus-ring inline-flex min-h-14 items-center justify-center rounded-2xl bg-navy px-5 py-4 text-lg font-black text-white"
                >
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
    <MissionLayout eyebrow="교육용 미니 게임" title="버스 타기 미션" progressLabel={`STEP ${step}`} progress={progress}>
      <MissionStage
        backgroundSrc={backgroundFor(step)}
        backgroundAlt={step === 1 ? "동네 거리 배경" : step <= 4 ? "버스 정류장이 보이는 동네 길 배경" : "버스 내부 배경"}
        onMiss={step === 2 || step === 3 || step === 6 ? () => showHint() : undefined}
        className={step === 5 || step === 6 ? "bus-shake" : ""}
      >
        <div className="absolute left-4 right-4 top-4 z-[40] sm:left-5 sm:right-auto sm:w-[24rem]">
          <MissionInstructionCard step={step} total={TOTAL_STEPS} title={copy.title} mission={copy.mission} />
        </div>

        {hintToast ? (
          <div className="absolute left-4 right-4 top-[8.8rem] z-[100] rounded-2xl bg-white/95 px-4 py-3 text-center text-base font-black text-pointBlue shadow-soft ring-2 ring-pointBlue/25 sm:left-1/2 sm:right-auto sm:top-5 sm:w-[24rem] sm:-translate-x-1/2">
            {hintToast}
          </div>
        ) : null}

        {step <= 4 ? (
          <CharacterLayer
            type={step === 2 ? "studentSideWalk" : "student"}
            alt="학생 캐릭터"
            motion={step === 2 ? "walk" : "idle"}
            className={studentClassName}
            priority
          />
        ) : null}

        {step === 1 ? (
          <button
            type="button"
            aria-label="출발하기"
            onClick={() => moveTo(2)}
            className="focus-ring object-glow absolute bottom-[22rem] left-1/2 z-[45] min-h-16 w-[min(22rem,calc(100%-2rem))] -translate-x-1/2 cursor-pointer rounded-3xl bg-pointBlue px-8 py-5 text-2xl font-black text-white shadow-lg shadow-blue-500/25 transition hover:scale-[1.03] hover:bg-[#2563eb] active:scale-95 sm:bottom-[22rem]"
          >
            출발하기
          </button>
        ) : null}

        {step === 2 ? (
          <>
            <button
              type="button"
              aria-label="정류장 공간 누르기"
              onClick={() => moveTo(3)}
              className="focus-ring object-glow absolute bottom-[7.5rem] right-[2%] z-[35] h-52 w-40 cursor-pointer rounded-[32px] border-4 border-pointBlue/55 bg-transparent shadow-[0_0_34px_rgba(59,130,246,0.38)] transition hover:scale-[1.04] hover:shadow-[0_0_46px_rgba(59,130,246,0.55)] active:scale-95 sm:bottom-[6.25rem] sm:right-[4%] sm:h-80 sm:w-64"
            >
              <span className="sr-only">정류장 공간 누르기</span>
            </button>
            <div className="pointer-events-none absolute bottom-[22.5rem] right-[4%] z-[36] rounded-full bg-white/95 px-4 py-2 text-sm font-black text-pointBlue shadow-soft ring-2 ring-pointBlue/20 sm:bottom-[27rem] sm:right-[7%] sm:text-base">
              정류장을 눌러보세요
            </div>
          </>
        ) : null}

        {step === 3 ? (
          <InteractionObject
            src={assetPaths.busFrontal}
            alt="정류장으로 다가오는 버스"
            label="다가오는 버스 누르기"
            onClick={() => moveTo(4)}
            className="bottom-[13.4rem] left-1/2 z-[28] h-64 w-[min(78vw,20rem)] -translate-x-1/2 sm:bottom-[10rem] sm:h-[28rem] sm:w-[34rem]"
            imageClassName="drop-shadow-[0_28px_20px_rgba(11,42,91,0.28)]"
            active
          >
            <span className="absolute bottom-1 left-[16%] h-5 w-[68%] rounded-full bg-black/18 blur-sm sm:bottom-2" />
          </InteractionObject>
        ) : null}

        {step === 4 ? (
          <>
            <InteractionObject
              src={assetPaths.busSide}
              alt="도로 중앙에 멈춘 버스"
              label="버스 보기"
              onClick={() => showHint()}
              className="bottom-[15.4rem] left-1/2 z-[28] h-56 w-[min(94vw,24rem)] -translate-x-1/2 sm:bottom-[11rem] sm:h-[25rem] sm:w-[44rem]"
              imageClassName="drop-shadow-[0_30px_22px_rgba(11,42,91,0.28)]"
              active={false}
            >
              <span className="absolute bottom-2 left-[12%] h-5 w-[76%] rounded-full bg-black/18 blur-sm sm:bottom-3" />
            </InteractionObject>
            <button
              type="button"
              aria-label="탑승하기"
              onClick={() => moveTo(5)}
              className="focus-ring absolute bottom-[9.8rem] left-1/2 z-[45] min-h-16 w-[min(22rem,calc(100%-2rem))] -translate-x-1/2 cursor-pointer rounded-3xl bg-pointBlue px-8 py-5 text-2xl font-black text-white shadow-lg shadow-blue-500/25 transition hover:scale-[1.03] active:scale-95 sm:bottom-[8.6rem]"
            >
              탑승하기
            </button>
          </>
        ) : null}

        {step === 5 ? (
          <div className="absolute bottom-[15.75rem] left-4 right-4 z-[40] rounded-[28px] bg-white/95 p-5 shadow-[0_18px_54px_rgba(11,42,91,0.22)] ring-1 ring-[#dbeafe] backdrop-blur-md sm:bottom-[10rem] sm:left-auto sm:right-8 sm:w-[26rem]">
            <h3 className="text-2xl font-black text-navy">안내 방송</h3>
            <p className="mt-3 rounded-2xl bg-skySoft px-4 py-3 text-xl font-black leading-9 text-[#243b63]">
              {announcementHeard ? "다음 정류장은 도서관입니다." : "버스 안내 방송을 들어볼까요?"}
            </p>
            <button
              type="button"
              aria-label={announcementHeard ? "다음 단계로 가기" : "안내 방송 듣기"}
              onClick={() => {
                if (announcementHeard) {
                  moveTo(6);
                  return;
                }
                setAnnouncementHeard(true);
                setAiMessage("다음 정류장은 도서관입니다.");
              }}
              className="focus-ring mt-5 min-h-14 w-full rounded-2xl bg-pointBlue px-5 py-4 text-lg font-black text-white transition hover:scale-[1.02] active:scale-95"
            >
              {announcementHeard ? "다음" : "안내 방송 듣기"}
            </button>
          </div>
        ) : null}

        {step === 6 ? (
          <InteractionObject
            src={assetPaths.bell}
            alt="하차벨"
            label="빨간 하차벨 누르기"
            onClick={completeMission}
            className="right-1/2 top-[32%] z-[35] h-52 w-48 translate-x-1/2 sm:right-[12%] sm:top-[25%] sm:h-80 sm:w-72 sm:translate-x-0"
            imageClassName={bellPressed ? "drop-shadow-[0_0_34px_rgba(239,68,68,0.9)]" : "drop-shadow-[0_0_26px_rgba(239,68,68,0.5)]"}
            active
          >
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/95 px-4 py-2 text-sm font-black text-[#dc2626] shadow-soft ring-2 ring-[#fecaca]">
              눌러보세요
            </span>
            {bellPressed ? (
              <span className="absolute left-1/2 top-2 -translate-x-1/2 rounded-full bg-[#ef4444] px-5 py-2 text-lg font-black text-white shadow-lg">
                SUCCESS
              </span>
            ) : null}
          </InteractionObject>
        ) : null}

        <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-[50] sm:bottom-4 sm:left-4 sm:right-4">
          <AIHelperBar message={aiMessage} onHint={() => showHint()} />
        </div>
      </MissionStage>
    </MissionLayout>
  );
}
