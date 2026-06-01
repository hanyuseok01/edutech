import Link from "next/link";
import { SafeImage } from "@/components/common/SafeImage";
import { assetPaths } from "@/lib/assets";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#dbeafe] bg-skySoft/92 px-5 py-3 backdrop-blur sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link href="/" aria-label="해밀이음 홈으로 가기" className="focus-ring flex items-center gap-3 rounded-2xl px-2 py-2">
          <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#dbeafe] sm:h-16 sm:w-16">
            <SafeImage src={assetPaths.logo} alt="해밀이음 로고" fill sizes="64px" className="object-contain p-1" fallbackLabel="해" />
          </span>
          <span className="text-2xl font-black text-navy sm:text-3xl">해밀이음</span>
        </Link>
        <nav aria-label="상단 메뉴" className="hidden items-center gap-2 md:flex">
          {[
            { href: "/profile", label: "나의 기록" },
            { href: "/emotion", label: "마음" },
            { href: "/mission", label: "미션" },
            { href: "/reward", label: "칭찬" }
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-2xl px-4 py-3 text-base font-bold text-navy hover:bg-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
