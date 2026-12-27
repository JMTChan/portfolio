interface SectionHeadProps {
  title: string;
  sub: string;
}

/** Section title with a short plain description beside it (below it on phones). */
export default function SectionHead({ title, sub }: SectionHeadProps) {
  return (
    <div className="mb-10 flex flex-col gap-x-8 gap-y-1 border-b border-border-strong pb-5 sm:flex-row sm:items-baseline sm:justify-between">
      <h2 className="text-3xl font-semibold tracking-tight text-foreground">{title}</h2>
      <p className="text-base text-subtle">{sub}</p>
    </div>
  );
}
