"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import type { Project } from "@/lib/types";
import Placeholder from "./Placeholder";
import CaseStudySection from "./CaseStudySection";

const sectionTitles = {
  overview: { en: "Overview", id: "Overview" },
  role: { en: "Role & collaboration", id: "Peran & kolaborasi" },
  explore: { en: "Wireframes & early exploration", id: "Wireframe & eksplorasi awal" },
  iteration: { en: "Iteration", id: "Iterasi" },
  handoff: { en: "Handoff & documentation", id: "Handoff & dokumentasi" },
  reflection: { en: "Reflection", id: "Refleksi" },
};

const metaLabels = {
  role: { en: "Role", id: "Peran" },
  company: { en: "Company", id: "Perusahaan" },
  period: { en: "Period", id: "Periode" },
  scope: { en: "Scope", id: "Cakupan" },
};

export default function CaseStudy({
  project,
  nextProject,
}: {
  project: Project;
  nextProject: Project;
}) {
  const { lang, t } = useLang();

  return (
    <main className="mx-auto max-w-[1240px] px-4 pb-24 pt-10 sm:px-6">
      <Link
        href="/#works"
        className="inline-flex items-center gap-1.5 text-sm text-sub transition-colors hover:text-ink"
      >
        ← {lang === "en" ? "All works" : "Semua karya"}
      </Link>

      <header className="mt-8 space-y-6 border-b border-line pb-12">
        <p className="eyebrow">
          {project.num} — {t(project.kind)}
        </p>
        <h1 className="max-w-[16ch] text-[clamp(2.375rem,7vw,6rem)] font-medium leading-[0.94] tracking-[-0.045em]">
          {project.title}
        </h1>
        <p className="max-w-[60ch] text-lg leading-relaxed text-sub sm:text-xl">
          {t(project.tagline)}
        </p>

        <div className="grid grid-cols-2 gap-6 pt-6 sm:grid-cols-4">
          <div className="border-l-2 border-line pl-4">
            <p className="eyebrow">{t(metaLabels.role)}</p>
            <p className="mt-1 text-sm">{t(project.meta.role)}</p>
          </div>
          <div className="border-l-2 border-line pl-4">
            <p className="eyebrow">{t(metaLabels.company)}</p>
            <p className="mt-1 text-sm">{project.meta.company}</p>
          </div>
          <div className="border-l-2 border-line pl-4">
            <p className="eyebrow">{t(metaLabels.period)}</p>
            <p className="mt-1 text-sm">{project.meta.period}</p>
          </div>
          <div className="border-l-2 border-line pl-4">
            <p className="eyebrow">{t(metaLabels.scope)}</p>
            <p className="mt-1 text-sm">{t(project.meta.scope)}</p>
          </div>
        </div>
      </header>

      <div className="pt-12">
        <Placeholder label={project.heroSlotLabel} ratio="16 / 9" />
      </div>

      <CaseStudySection number="01" title={t(sectionTitles.overview)}>
        {t(project.overview)
          .split("\n\n")
          .map((para, i) => (
            <p key={i} className="max-w-[68ch] text-[15px] leading-relaxed text-sub">
              {para}
            </p>
          ))}
        <a
          href={project.externalLink.href}
          target={project.externalLink.href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
          className="btn-primary inline-block rounded-full px-5 py-2.5 text-sm font-medium"
        >
          {t(project.externalLink.label)} →
        </a>
      </CaseStudySection>

      <CaseStudySection number="02" title={t(sectionTitles.role)}>
        <p className="max-w-[68ch] text-[15px] leading-relaxed text-sub">{t(project.role)}</p>
        <div className="space-y-3">
          {project.team.map((member, i) => (
            <div
              key={i}
              className="glass flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <span className="shrink-0 font-medium sm:w-32">{t(member.label)}</span>
              <span className="text-sm leading-relaxed text-sub">{t(member.description)}</span>
            </div>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection number="03" title={t(sectionTitles.explore)}>
        <p className="max-w-[68ch] text-[15px] leading-relaxed text-sub">{t(project.explore)}</p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">
          {project.sketches.map((sketch, i) => (
            <div key={i} className="space-y-2">
              <Placeholder label={t(sketch.label)} ratio="4 / 3" />
            </div>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection number="04" title={t(sectionTitles.iteration)}>
        <div className="space-y-10">
          {project.iterations.map((iteration, i) => (
            <div key={i} className="glass space-y-4 p-5 sm:p-6">
              <div className="grid grid-cols-2 gap-3">
                <Placeholder label="BEFORE" ratio="4 / 3" />
                <Placeholder label="AFTER" ratio="4 / 3" />
              </div>
              <h3 className="font-medium tracking-[-0.02em]">{t(iteration.title)}</h3>
              <p className="text-sm leading-relaxed text-sub">{t(iteration.body)}</p>
            </div>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection number="05" title={t(sectionTitles.handoff)}>
        <p className="max-w-[68ch] text-[15px] leading-relaxed text-sub">{t(project.handoff)}</p>
        <div className="flex flex-wrap gap-2">
          {project.deliverables.map((d, i) => (
            <span
              key={i}
              className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-mut"
            >
              {t(d)}
            </span>
          ))}
        </div>
      </CaseStudySection>

      <CaseStudySection number="06" title={t(sectionTitles.reflection)}>
        <p className="max-w-[52ch] text-[clamp(1.25rem,2.6vw,1.75rem)] font-medium leading-[1.3] tracking-[-0.02em]">
          “{t(project.reflection)}”
        </p>
      </CaseStudySection>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
        <Link href="/#works" className="text-sm text-sub transition-colors hover:text-ink">
          ← {lang === "en" ? "All works" : "Semua karya"}
        </Link>
        <Link
          href={`/work/${nextProject.slug}`}
          className="text-sm font-medium transition-colors hover:text-[var(--accent)]"
        >
          {lang === "en" ? "Next project" : "Proyek selanjutnya"}: {nextProject.title} →
        </Link>
      </div>
    </main>
  );
}
