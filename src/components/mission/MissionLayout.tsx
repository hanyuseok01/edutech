import type { ReactNode } from "react";
import { ProgressBar } from "@/components/common/ProgressBar";

type MissionLayoutProps = {
  eyebrow: string;
  title: string;
  progressLabel: string;
  progress: number;
  children: ReactNode;
};

export function MissionLayout({ eyebrow, title, progressLabel, progress, children }: MissionLayoutProps) {
  return (
    <main className="px-4 py-4 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-4">
        <section className="rounded-[28px] bg-white p-4 shadow-soft ring-1 ring-[#dbeafe] sm:p-5">
          <div className="grid gap-4 lg:grid-cols-[1fr_20rem] lg:items-center">
            <div>
              <p className="text-base font-black text-pointBlue">{eyebrow}</p>
              <h1 className="mt-1 text-3xl font-black text-navy sm:text-4xl">{title}</h1>
            </div>
            <ProgressBar value={progress} label={progressLabel} />
          </div>
        </section>
        {children}
      </div>
    </main>
  );
}
