import Link from "next/link";

type MissionCardProps = {
  title: string;
  description: string;
  href: string;
  badge?: string;
};

export function MissionCard({ title, description, href, badge = "연습 시작" }: MissionCardProps) {
  return (
    <article className="rounded-[28px] bg-white p-6 shadow-soft ring-1 ring-[#dbeafe]">
      <h2 className="text-2xl font-black text-navy">{title}</h2>
      <p className="mt-3 min-h-14 text-lg font-semibold leading-8 text-[#40516d]">{description}</p>
      <Link
        href={href}
        aria-label={`${title} ${badge}`}
        className="focus-ring mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-pointBlue px-5 py-4 text-lg font-black text-white shadow-lg shadow-blue-500/20 hover:bg-[#2563eb]"
      >
        {badge}
      </Link>
    </article>
  );
}
