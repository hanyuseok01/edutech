type MissionInstructionCardProps = {
  step: number;
  total: number;
  title: string;
  mission: string;
};

export function MissionInstructionCard({ step, total, title, mission }: MissionInstructionCardProps) {
  return (
    <section className="rounded-[26px] bg-white/96 p-4 shadow-soft ring-1 ring-[#dbeafe] backdrop-blur sm:p-5">
      <p className="text-sm font-black text-pointBlue">
        STEP {step} / {total}
      </p>
      <h2 className="mt-1 text-2xl font-black text-navy">{title}</h2>
      <p className="mt-2 text-lg font-bold leading-8 text-[#40516d]">{mission}</p>
    </section>
  );
}
