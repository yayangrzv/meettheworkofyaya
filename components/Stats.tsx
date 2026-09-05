"use client";

import { useLang } from "@/lib/lang-context";
import { stats } from "@/lib/data";

export default function Stats() {
  const { t } = useLang();

  return (
    <section className="border-t border-line">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 md:py-16">
        {stats.map((stat) => (
          <div key={stat.number}>
            <p className="text-[clamp(2rem,5vw,3rem)] font-medium leading-none tracking-[-0.03em]">
              {stat.number}
            </p>
            <p className="eyebrow mt-2">{t(stat.label)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
