"use client";

import Link from "next/link";
import { useState } from "react";
import { SafeImage } from "@/components/common/SafeImage";
import { Toast } from "@/components/common/Toast";
import { useStudentData } from "@/hooks/useStudentData";
import { assetPaths } from "@/lib/assets";

const missionCards = [
  {
    title: "버스 타기",
    description: "정류장에서 기다리고, 버스를 타고, 하차벨을 눌러요.",
    status: "진행 가능",
    src: assetPaths.busStation,
    href: "/mission/bus",
    threeHref: "/mission/bus-3d",
    cta: "체험 시작",
    ready: true
  },
  {
    title: "편의점 이용하기",
    description: "물건을 고르고, 가격을 확인하고, 계산하는 연습을 해요.",
    status: "진행 가능",
    src: assetPaths.storeOutside,
    href: "/mission/store",
    threeHref: "/mission/store-3d",
    cta: "체험 시작",
    ready: true
  },
  {
    title: "키오스크 주문하기",
    description: "메뉴를 고르고 주문하는 연습이에요.",
    status: "준비 중",
    src: assetPaths.kiosk,
    href: "#",
    threeHref: "",
    cta: "준비 중",
    ready: false
  }
];

export default function MissionPage() {
  const { data } = useStudentData();
  const [toast, setToast] = useState("");
  const busCount = data?.missions.filter((record) => record.missionId === "bus").length ?? 0;
  const storeCount = data?.missions.filter((record) => record.missionId === "store").length ?? 0;

  const showComingSoon = () => {
    setToast("키오스크 연습은 곧 만날 수 있어요.");
    window.setTimeout(() => setToast(""), 1800);
  };

  return (
    <main className="px-5 py-6 pb-36 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="overflow-hidden rounded-[32px] bg-white shadow-soft ring-1 ring-[#dbeafe]">
          <div className="grid lg:grid-cols-[1fr_1.1fr]">
            <div className="p-6 sm:p-8">
              <p className="text-lg font-black text-pointBlue">교육용 미니 게임</p>
              <h1 className="mt-2 text-4xl font-black text-navy">우리 동네 연습</h1>
              <p className="mt-3 text-xl font-semibold leading-9 text-[#40516d]">
                그림 속 장소를 누르며 실제 상황을 미리 연습해요.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <p className="rounded-2xl bg-cream p-4 text-lg font-black text-navy">버스 타기 {busCount}회 완료</p>
                <p className="rounded-2xl bg-mint p-4 text-lg font-black text-navy">편의점 {storeCount}회 완료</p>
              </div>
            </div>
            <div className="relative min-h-80 overflow-hidden lg:min-h-full">
              <SafeImage src={assetPaths.street} alt="동네 길 배경" fill priority sizes="(max-width: 1024px) 100vw, 680px" className="object-cover" fallbackLabel="동네 배경" />
              <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 sm:h-44 sm:w-44">
                <SafeImage src={assetPaths.aiRobotHi} alt="AI 친구" fill sizes="176px" className="game-float object-contain drop-shadow-xl" fallbackLabel="AI" />
              </div>
            </div>
          </div>
        </section>

        {toast ? (
          <div className="fixed left-1/2 top-24 z-[100] w-[min(24rem,calc(100%-2rem))] -translate-x-1/2">
            <Toast message={toast} />
          </div>
        ) : null}

        <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {missionCards.map((mission) => (
            <article key={mission.title} className="flex min-h-[32rem] flex-col overflow-hidden rounded-[30px] bg-white shadow-soft ring-1 ring-[#dbeafe]">
              <div className="relative aspect-[4/3] bg-skySoft">
                <SafeImage src={mission.src} alt={`${mission.title} 이미지`} fill sizes="(max-width: 768px) 100vw, 380px" className="object-cover" fallbackLabel="이미지 준비 중" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className={`w-fit rounded-full px-4 py-2 text-base font-black ${mission.ready ? "bg-mint text-navy" : "bg-cream text-navy"}`}>
                  {mission.status}
                </p>
                <h2 className="mt-4 text-2xl font-black text-navy">{mission.title}</h2>
                <p className="mt-3 flex-1 text-lg font-semibold leading-8 text-[#40516d]">{mission.description}</p>
                {mission.ready ? (
                  <div className="mt-5 grid gap-3">
                    <Link href={mission.href} aria-label={`${mission.title} ${mission.cta}`} className="focus-ring inline-flex min-h-14 w-full cursor-pointer items-center justify-center rounded-2xl bg-pointBlue px-5 py-4 text-lg font-black text-white shadow-lg shadow-blue-500/20 transition hover:scale-[1.02] hover:bg-[#2563eb]">
                      {mission.cta}
                    </Link>
                    <Link href={mission.threeHref} aria-label={`${mission.title} 3D로 해보기`} className="focus-ring inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-2xl bg-white px-5 py-3 text-base font-black text-pointBlue ring-2 ring-[#bfdbfe] transition hover:scale-[1.02] hover:bg-[#eff6ff]">
                      3D로 해보기
                    </Link>
                  </div>
                ) : (
                  <button type="button" aria-label={`${mission.title} 준비 중 안내 보기`} onClick={showComingSoon} className="focus-ring mt-5 min-h-14 w-full cursor-pointer rounded-2xl bg-[#94a3b8] px-5 py-4 text-lg font-black text-white transition hover:scale-[1.02]">
                    준비 중
                  </button>
                )}
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
