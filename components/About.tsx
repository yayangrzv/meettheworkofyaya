"use client";

import { useLang } from "@/lib/lang-context";
import { processSteps, timeline, skillGroups } from "@/lib/data";
import SectionHeader from "./SectionHeader";

const statement = {
  en: "I design by understanding the problem, exploring openly, and refining the details with intention. Layouts get rhythm, systems get documented, and enough personality survives that the work still feels made by a person.",
  id: "Saya merancang dengan memahami masalahnya, bereksplorasi tanpa batasan dulu, lalu merapikan detail dengan sengaja. Layout diberi ritme, sistem didokumentasikan, dan cukup banyak karakter yang tersisa agar hasilnya tetap terasa dibuat manusia.",
};

const supporting = {
  en: "Most of my work lives in places where the domain is heavier than the interface: fleet monitoring, data governance, institutional workflows. That means a lot of time spent with people who know the process better than I do, and a lot of care spent on documentation so the handover isn't a second project.",
  id: "Sebagian besar pekerjaan saya ada di ranah yang bebannya lebih di domain daripada antarmuka: monitoring fleet, tata kelola data, alur kerja institusi. Artinya banyak waktu bersama orang yang lebih paham prosesnya daripada saya, dan banyak perhatian pada dokumentasi agar handover tidak jadi project kedua.",
};

export default function About() {
  const { lang, t } = useLang();

  return (
    <section id="about" className="scroll-mt-[68px] border-t border-line">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeader eyebrow={lang === "en" ? "03 — About" : "03 — Tentang"} />

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
          {/* Left column */}
          <div className="space-y-8">
            <p className="text-[clamp(1.375rem,2.7vw,2.125rem)] font-medium leading-[1.2] tracking-[-0.03em]">
              {t(statement)}
            </p>
            <p className="max-w-[58ch] text-[15px] leading-relaxed text-sub">{t(supporting)}</p>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              {processSteps.map((step) => (
                <div key={step.number} className="glass space-y-2 p-5">
                  <span className="font-mono text-xs text-mut">{step.number}</span>
                  <h3 className="font-medium tracking-[-0.02em]">{t(step.title)}</h3>
                  <p className="text-sm leading-relaxed text-sub">{t(step.description)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-12">
            <div>
              <p className="eyebrow mb-4">{lang === "en" ? "Experience" : "Pengalaman"}</p>
              <div className="space-y-5">
                {timeline.map((entry, i) => (
                  <div key={i} className="border-t border-line pt-3">
                    <p className="font-mono text-[11px] text-mut">{t(entry.dates)}</p>
                    <p className="mt-1 font-medium">{t(entry.role)}</p>
                    <p className="mt-1 text-sm leading-relaxed text-sub">{t(entry.description)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="eyebrow mb-4">{lang === "en" ? "Skills & tools" : "Keahlian & tools"}</p>
              <div className="space-y-5">
                {skillGroups.map((group, i) => (
                  <div key={i} className="border-t border-line pt-3">
                    <p className="font-mono text-[11px] text-mut">{t(group.category)}</p>
                    <p className="mt-1 text-sm leading-relaxed text-sub">{t(group.content)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
