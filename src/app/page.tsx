"use client";

import { BookOpen, Heart, LifeBuoy, MapPin, MessageCircle, UserRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { ProgressBar } from "@/components/common/ProgressBar";
import { SafeImage } from "@/components/common/SafeImage";
import { StudentModal } from "@/components/student/StudentModal";
import { useStudentData } from "@/hooks/useStudentData";
import { assetPaths } from "@/lib/assets";
import { getToday } from "@/lib/studentData";

type LearningCard = {
  href: string;
  icon: LucideIcon;
  iconSrc: string;
  title: string;
  description: string;
  state: string;
  cta: string;
  tone: string;
};

const quickLinks = [
  { href: "/read", label: "읽기", icon: BookOpen },
  { href: "/chat", label: "대화", icon: MessageCircle },
  { href: "/mission", label: "미션", icon: MapPin },
  { href: "/emotion", label: "마음", icon: Heart }
];

const learningCards: LearningCard[] = [
  {
    href: "/read",
    icon: BookOpen,
    iconSrc: assetPaths.icons.read,
    title: "쉬운 글 읽기",
    description: "긴 글을 짧게 나눠서 읽어요.",
    state: "오늘 3문장 연습",
    cta: "읽기 시작",
    tone: "from-[#dbeafe] to-[#e8fff5]"
  },
  {
    href: "/chat",
    icon: MessageCircle,
    iconSrc: assetPaths.icons.chat,
    title: "AI 친구와 대화",
    description: "친구에게 말하는 연습을 해요.",
    state: "상황 대화 연습",
    cta: "대화하기",
    tone: "from-[#fff7e8] to-[#eaf4ff]"
  },
  {
    href: "/mission",
    icon: MapPin,
    iconSrc: assetPaths.icons.mission,
    title: "우리 동네 연습",
    description: "버스와 가게를 실제처럼 연습해요.",
    state: "버스 타기 진행 가능",
    cta: "미션 보러가기",
    tone: "from-[#e8fff5] to-[#fff0f3]"
  },
  {
    href: "/emotion",
    icon: Heart,
    iconSrc: assetPaths.icons.emotion,
    title: "마음 기록하기",
    description: "오늘 기분과 작은 성공을 기록해요.",
    state: "오늘 마음 저장",
    cta: "기록하기",
    tone: "from-[#fff0f3] to-[#fff7e8]"
  }
];

function FeatureIcon({ card }: { card: LearningCard }) {
  const Icon = card.icon;

  return (
    <div className={`relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-[26px] bg-gradient-to-br ${card.tone} shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_30px_rgba(11,42,91,0.12)] ring-1 ring-white/70`}>
      {/* /public/icons/*.png가 추가되면 이 버블 안에 이미지 레이어를 연결할 수 있습니다. */}
      <Icon aria-hidden="true" className="relative z-10 text-pointBlue drop-shadow-sm" size={36} />
    </div>
  );
}

export default function Home() {
  const { data, saveSos } = useStudentData();
  const [helpOpen, setHelpOpen] = useState(false);
  const today = getToday();
  const todayEmotion = data?.emotions.find((record) => record.date === today);
  const todayMissionCount = data?.missions.filter((record) => record.date === today).length ?? 0;
  const routinePercent = todayEmotion ? Math.round((todayEmotion.completedRoutines / 3) * 100) : 0;

  return (
    <main className="px-5 py-6 pb-32 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        <section className="overflow-hidden rounded-[36px] bg-white shadow-soft ring-1 ring-[#dbeafe]">
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
            <div className="flex flex-col justify-center">
              <p className="inline-flex w-fit rounded-full bg-mint px-5 py-3 text-base font-black text-navy">
                해밀이음과 함께해요
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-black leading-tight text-navy sm:text-5xl lg:text-6xl">
                오늘도 천천히 해볼까요?
              </h1>
              <div className="mt-5 space-y-2 text-xl font-bold leading-9 text-[#40516d]">
                <p>해밀이음이 옆에서 도와줄게요.</p>
                <p>하나씩 눌러보며 연습해요.</p>
              </div>
              <Link
                href="/mission/bus"
                aria-label="오늘 버스 미션 계속하기"
                className="focus-ring mt-7 inline-flex min-h-16 w-full max-w-sm items-center justify-center rounded-2xl bg-pointBlue px-6 py-4 text-xl font-black text-white shadow-lg shadow-blue-500/25 hover:bg-[#2563eb]"
              >
                오늘 미션 계속하기
              </Link>
            </div>
            <div className="rounded-[32px] bg-skySoft p-5">
              <div className="grid gap-4 sm:grid-cols-[12rem_1fr] sm:items-center">
                <div className="relative mx-auto h-52 w-40 sm:h-72 sm:w-52">
                  <SafeImage src={assetPaths.aiRobotHi} alt="손을 흔드는 AI 친구" fill priority sizes="220px" className="game-float object-contain" fallbackLabel="AI" />
                </div>
                <div>
                  <div className="rounded-[28px] bg-white p-5 text-xl font-black leading-8 text-navy shadow-sm">
                    준비되면 하나씩 눌러봐요!
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {quickLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-label={`${item.label} 바로가기`}
                          className="focus-ring flex min-h-20 flex-col items-center justify-center rounded-2xl bg-white text-base font-black text-navy shadow-sm hover:scale-[1.03]"
                        >
                          <Icon aria-hidden="true" className="text-pointBlue" />
                          <span className="mt-1">{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="주요 학습" className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {learningCards.map((card) => (
            <article key={card.href} className="flex min-h-[23rem] flex-col justify-between rounded-[30px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe]">
              <div>
                <FeatureIcon card={card} />
                <h2 className="mt-5 text-2xl font-black leading-tight text-navy">{card.title}</h2>
                <p className="mt-3 min-h-16 text-lg font-bold leading-8 text-[#40516d]">{card.description}</p>
                <p className="mt-4 rounded-2xl bg-cream px-4 py-3 text-base font-black text-navy">{card.state}</p>
              </div>
              <Link href={card.href} aria-label={`${card.title} ${card.cta}`} className="focus-ring mt-6 inline-flex min-h-14 items-center justify-center rounded-2xl bg-pointBlue px-5 py-4 text-lg font-black text-white hover:bg-[#2563eb]">
                {card.cta}
              </Link>
            </article>
          ))}
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-[30px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-3xl font-black text-navy">오늘의 미션</h2>
                <p className="mt-3 text-xl font-semibold leading-9 text-[#40516d]">
                  버스 안내 방송을 듣고 내릴 곳을 확인해요.
                </p>
              </div>
              <Link href="/mission/bus" aria-label="오늘의 미션 계속하기" className="focus-ring inline-flex min-h-16 items-center justify-center rounded-2xl bg-pointBlue px-7 py-4 text-xl font-black text-white">
                계속하기
              </Link>
            </div>
            <div className="mt-7">
              <ProgressBar value={60} label="미션 진행" />
            </div>
          </article>

          <article className="rounded-[30px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe] sm:p-8">
            <div className="flex items-center gap-3">
              <UserRound aria-hidden="true" className="text-pointBlue" size={32} />
              <h2 className="text-2xl font-black text-navy">나의 오늘</h2>
            </div>
            <div className="mt-5 grid gap-3 text-lg font-bold text-[#40516d]">
              <p>마음: {todayEmotion ? todayEmotion.emotion : "아직 기록 전"}</p>
              <p>루틴: {routinePercent}%</p>
              <p>미션: {todayMissionCount}개 완료</p>
            </div>
            <Link href="/profile" aria-label="내 기록 보기" className="focus-ring mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-navy px-5 py-4 text-lg font-black text-white">
              내 기록 보기
            </Link>
          </article>
        </section>

        <button
          type="button"
          aria-label="도움이 필요해요 버튼 열기"
          onClick={() => setHelpOpen(true)}
          className="focus-ring flex min-h-16 items-center justify-center gap-3 rounded-[24px] bg-[#ff7f8d] px-6 py-4 text-xl font-black text-white shadow-lg shadow-[#ff7f8d]/25 hover:bg-[#f46878]"
        >
          <LifeBuoy aria-hidden="true" />
          도움이 필요해요
        </button>
      </div>

      <StudentModal open={helpOpen} title="괜찮아요. 도움을 요청할 수 있어요." onClose={() => setHelpOpen(false)} actionLabel="확인했어요">
        <div className="space-y-4">
          <p className="rounded-2xl bg-blush p-5 text-xl font-semibold leading-9 text-navy">
            선생님이나 보호자에게 도움을 요청하는 화면입니다.
            <br />
            이번 MVP에서는 실제 전송하지 않습니다.
          </p>
          <button type="button" aria-label="도움 요청 기록 남기기" onClick={() => saveSos("학생이 도움 요청 버튼을 눌렀습니다.")} className="focus-ring min-h-14 w-full rounded-2xl bg-[#ff7f8d] px-5 py-4 text-lg font-black text-white">
            도움 요청 기록하기
          </button>
        </div>
      </StudentModal>
    </main>
  );
}
