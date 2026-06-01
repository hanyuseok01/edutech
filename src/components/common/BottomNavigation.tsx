"use client";

import { BookOpen, Heart, Home, MapPin, Star, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "홈", icon: Home },
  { href: "/emotion", label: "마음", icon: Heart },
  { href: "/mission", label: "미션", icon: MapPin },
  { href: "/read", label: "읽기", icon: BookOpen },
  { href: "/profile", label: "나", icon: UserRound },
  { href: "/reward", label: "칭찬", icon: Star }
];

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="하단 메뉴"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#dbeafe] bg-white/95 px-2 py-2 shadow-[0_-10px_30px_rgba(11,42,91,0.08)] backdrop-blur md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-6 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={`${item.label} 페이지로 가기`}
              className={`focus-ring flex min-h-14 flex-col items-center justify-center rounded-2xl text-xs font-black ${
                active ? "bg-skySoft text-pointBlue" : "text-[#51627c]"
              }`}
            >
              <Icon aria-hidden="true" size={22} />
              <span className="mt-1">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
