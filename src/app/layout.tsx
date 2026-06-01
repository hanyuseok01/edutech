import type { Metadata } from "next";
import { AppHeader } from "@/components/common/AppHeader";
import { BottomNavigation } from "@/components/common/BottomNavigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "해밀이음 학생 앱",
  description: "경계선 지능 학생과 느린 학습자를 위한 AI 기반 교육 안전지대 Web App",
  icons: {
    icon: "/favicon.svg"
  },
  manifest: "/manifest.json"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppHeader />
        {children}
        <BottomNavigation />
      </body>
    </html>
  );
}
