export default function CaseStudySection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 gap-6 border-t border-line py-12 lg:grid-cols-[200px_1fr] lg:gap-12 lg:py-16">
      <div className="eyebrow lg:sticky lg:top-24 lg:self-start">
        {number} — {title}
      </div>
      <div className="min-w-0 space-y-6">{children}</div>
    </section>
  );
}
