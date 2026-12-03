"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { deskCopy } from "@/lib/desk-copy";
import type { Project } from "@/lib/types";
import { DeskSlot } from "./desk/DeskPage";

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

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="cs-sec">
      <h2 className="dk-label cs-sec-title">{title}</h2>
      <div className="cs-sec-body">{children}</div>
    </section>
  );
}

export default function CaseStudy({ project, nextProject }: { project: Project; nextProject: Project }) {
  const { lang, t } = useLang();

  return (
    <main className="dk-page">
      <section className="wk-box">
        <Link href="/works/" className="wk-back">
          {lang === "en" ? "← back to selected works" : "← balik ke karya pilihan"}
        </Link>
        <p className="dk-label cs-kind">{t(project.kind)}</p>
        <h1 className="dp-title">{project.title}</h1>
        <p className="wk-intro">{t(project.tagline)}</p>

        <div className="cs-meta">
          {(
            [
              [metaLabels.role, t(project.meta.role)],
              [metaLabels.company, project.meta.company],
              [metaLabels.period, project.meta.period],
              [metaLabels.scope, t(project.meta.scope)],
            ] as const
          ).map(([label, value]) => (
            <div key={label.en} className="cs-meta-item">
              <p className="dk-meta">{t(label)}</p>
              <p className="cs-meta-val">{value}</p>
            </div>
          ))}
        </div>

        <div className="cs-hero">
          <DeskSlot label={project.heroSlotLabel} ratio="16 / 9" />
        </div>

        <Section title={t(sectionTitles.overview)}>
          {t(project.overview)
            .split("\n\n")
            .map((para, i) => (
              <p key={i} className="cs-p">
                {para}
              </p>
            ))}
          <a
            href={project.externalLink.href}
            target={project.externalLink.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="dp-pill dp-pill-blue"
          >
            {t(project.externalLink.label)} →
          </a>
        </Section>

        <Section title={t(sectionTitles.role)}>
          <p className="cs-p">{t(project.role)}</p>
          <div className="cs-team">
            {project.team.map((member, i) => (
              <div key={i} className="dp-card cs-team-row">
                <span className="dp-card-title">{t(member.label)}</span>
                <span className="dp-card-body">{t(member.description)}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title={t(sectionTitles.explore)}>
          <p className="cs-p">{t(project.explore)}</p>
          <div className="cs-sketches">
            {project.sketches.map((sketch, i) => (
              <DeskSlot key={i} label={t(sketch.label)} />
            ))}
          </div>
        </Section>

        <Section title={t(sectionTitles.iteration)}>
          <div className="cs-iters">
            {project.iterations.map((it, i) => (
              <article key={i} className="dp-card">
                <div className="cs-ba">
                  <DeskSlot label="before" />
                  <DeskSlot label="after" />
                </div>
                <h3 className="dp-card-title">{t(it.title)}</h3>
                <p className="dp-card-body">{t(it.body)}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section title={t(sectionTitles.handoff)}>
          <p className="cs-p">{t(project.handoff)}</p>
          <div className="dp-pills">
            {project.deliverables.map((d, i) => (
              <span key={i} className="dp-pill dp-pill-static">
                {t(d)}
              </span>
            ))}
          </div>
        </Section>

        <Section title={t(sectionTitles.reflection)}>
          <p className="dp-hand cs-quote">&ldquo;{t(project.reflection)}&rdquo;</p>
        </Section>

        <div className="cs-foot">
          <Link href="/works/" className="wk-back">
            {lang === "en" ? "← all works" : "← semua karya"}
          </Link>
          <Link href={`/work/${nextProject.slug}/`} className="cs-next">
            <span className="dk-meta">{lang === "en" ? "next project" : "proyek selanjutnya"}</span>
            <span className="cs-next-title">{nextProject.title} →</span>
          </Link>
        </div>
      </section>
      <footer className="dk-footer">{deskCopy[lang].footer}</footer>
    </main>
  );
}
