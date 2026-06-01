type FeatureCardProps = {
  feature: {
    syllable: string;
    icon: string;
    title: string;
    description: string;
    helper: string;
    buttonLabel: string;
    tone: "cream" | "mint" | "sky" | "blush";
  };
  onClick: () => void;
};

const toneClass = {
  cream: "bg-cream ring-[#ffe0ab]",
  mint: "bg-mint ring-[#bdeedc]",
  sky: "bg-skySoft ring-[#c8ddff]",
  blush: "bg-blush ring-[#ffd6de]"
};

export function StudentFeatureCard({ feature, onClick }: FeatureCardProps) {
  return (
    <article
      className={`${toneClass[feature.tone]} flex min-h-[25rem] flex-col justify-between rounded-[30px] p-6 shadow-soft ring-1`}
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-4xl shadow-sm">
            {feature.icon}
          </span>
          <span className="rounded-full bg-white px-4 py-2 text-lg font-black text-navy shadow-sm">
            {feature.syllable}
          </span>
        </div>
        <div className="space-y-3">
          <h2 className="text-2xl font-black leading-tight text-navy">{feature.title}</h2>
          <p className="text-lg font-bold leading-8 text-[#33445f]">{feature.description}</p>
          <p className="text-base font-semibold leading-7 text-[#60708a]">{feature.helper}</p>
        </div>
      </div>
      <button
        type="button"
        aria-label={`${feature.title} ${feature.buttonLabel}`}
        onClick={onClick}
        className="focus-ring mt-8 min-h-16 w-full rounded-2xl bg-pointBlue px-5 py-4 text-xl font-black text-white shadow-lg shadow-blue-500/25 transition hover:bg-[#2563eb]"
      >
        {feature.buttonLabel}
      </button>
    </article>
  );
}
