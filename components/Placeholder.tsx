export default function Placeholder({
  label,
  className = "",
  ratio = "4 / 3",
}: {
  label: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      className={`placeholder-pattern flex items-end rounded-xl ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <span className="font-mono text-[10px] uppercase tracking-wide text-mut bg-bg/70 px-2 py-1 m-2 rounded backdrop-blur-sm">
        {label}
      </span>
    </div>
  );
}
