export default function SectionHeader({
  eyebrow,
  right,
}: {
  eyebrow: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
      <span className="eyebrow">{eyebrow}</span>
      {right && <span className="eyebrow">{right}</span>}
    </div>
  );
}
