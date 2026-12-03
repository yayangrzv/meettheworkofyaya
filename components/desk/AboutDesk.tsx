"use client";

import { useLang } from "@/lib/lang-context";
import { deskCopy } from "@/lib/desk-copy";
import DeskPage from "./DeskPage";

export default function AboutDesk() {
  const { lang } = useLang();
  const c = deskCopy[lang];
  return (
    <DeskPage title={c.about}>
      <p className="dp-hand">
        {c.paragraph.map(([text, blue], i) =>
          blue ? (
            <span key={i} className="dp-blue">
              {text}
            </span>
          ) : (
            <span key={i}>{text}</span>
          ),
        )}
      </p>
      <h2 className="dk-label dp-gap">{c.bio.steps}</h2>
      <div className="dp-grid dp-grid-4">
        {c.bio.stepList.map((st) => (
          <article key={st.n} className="dp-card">
            <p className="dp-meta">{st.n}</p>
            <h3 className="dp-card-title">{st.title}</h3>
            <p className="dp-card-body">{st.body}</p>
          </article>
        ))}
      </div>
      <div className="dk-about">
        <div>
          <h2 className="dk-label">{c.bio.skills}</h2>
          {c.bio.skillList.map((sk) => (
            <div key={sk.k} className="dk-row">
              <p className="dk-meta">{sk.k}</p>
              <p className="dk-skill">{sk.v}</p>
            </div>
          ))}
        </div>
        <div>
          <h2 className="dk-label">{c.bio.exp}</h2>
          {c.bio.expList.map((ex) => (
            <div key={ex.when} className="dk-row dk-exp">
              <h3>
                {ex.role}, <em>{ex.org}</em>
              </h3>
              <p className="dk-meta">
                {ex.when} · {ex.where}
              </p>
              {ex.about && <p className="dk-exp-about">{ex.about}</p>}
              {ex.points.length > 0 && (
                <ul className="dk-exp-points">
                  {ex.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
      <a className="dp-pill dp-resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
        {lang === "en" ? "download my resume ↓" : "unduh resume-ku ↓"}
      </a>
    </DeskPage>
  );
}
