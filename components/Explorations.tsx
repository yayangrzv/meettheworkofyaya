"use client";

import { useLang } from "@/lib/lang-context";
import { explorations } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import Placeholder from "./Placeholder";

export default function Explorations() {
  const { lang, t } = useLang();

  return (
    <section id="explorations" className="scroll-mt-[68px] border-t border-line">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeader
          eyebrow={lang === "en" ? "04 — Explorations & playground" : "04 — Eksplorasi & playground"}
          right={lang === "en" ? "Side work, no brief" : "Kerja sampingan, tanpa brief"}
        />
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-8">
          {explorations.map((item, i) => (
            <div key={i} className="space-y-3">
              <Placeholder label={t(item.slotLabel)} ratio="1 / 1" />
              <h3 className="font-medium tracking-[-0.02em]">{t(item.title)}</h3>
              <p className="text-sm leading-relaxed text-sub">{t(item.description)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
