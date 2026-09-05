"use client";

import { useLang } from "@/lib/lang-context";
import { projects } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import WorkCard from "./WorkCard";

export default function Works() {
  const { lang } = useLang();

  return (
    <section id="works" className="scroll-mt-[68px] border-t border-line">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeader
          eyebrow={lang === "en" ? "02 — Selected works" : "02 — Karya terpilih"}
          right="2021 — 2026"
        />
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-8">
          {projects.map((project) => (
            <WorkCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
