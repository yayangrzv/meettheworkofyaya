"use client";

import { useLang } from "@/lib/lang-context";
import { socialLinks } from "@/lib/data";

const SOCIALS: { key: keyof typeof socialLinks; label: string }[] = [
  { key: "behance", label: "Behance" },
  { key: "dribbble", label: "Dribbble" },
  { key: "medium", label: "Medium" },
  { key: "linkedin", label: "LinkedIn" },
];

export default function Contact() {
  const { lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="scroll-mt-[68px] border-t border-line">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-24">
        <p className="eyebrow">
          {lang === "en" ? "06 — Available for collaborations" : "06 — Terbuka untuk kolaborasi"}
        </p>

        <div className="mt-8 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <a
            href="mailto:yayangrahmadina@gmail.com"
            className="inline-block border-b-2 border-ink pb-1 text-[clamp(1.2rem,4.8vw,3.9rem)] font-medium leading-none tracking-[-0.03em] transition-opacity hover:opacity-70"
          >
            yayangrahmadina@gmail.com
          </a>

          <div className="flex flex-col items-start gap-5 lg:items-end">
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm">
              {SOCIALS.map((s) => (
                <a
                  key={s.key}
                  href={socialLinks[s.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sub transition-colors hover:text-ink"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <div className="glass flex items-center gap-2.5 rounded-full px-4 py-2">
              <span className="flex items-end gap-[3px]" aria-hidden="true">
                <span className="eq-bar" />
                <span className="eq-bar" />
                <span className="eq-bar" />
              </span>
              <span className="font-mono text-[11px] text-mut">
                NOW PLAYING — Sound Forest · lofi playlist
              </span>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-6 font-mono text-xs text-mut sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} Yayang Rahmadina</span>
          <span>East Java, Indonesia · GMT+7</span>
        </div>
      </div>
    </section>
  );
}
