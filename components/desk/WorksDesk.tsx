"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { deskCopy } from "@/lib/desk-copy";

type Work = {
  name: string;
  meta: string;
  note: { en: string; id: string };
  tags: string[];
  rot: number;
  href?: string;
};

const WORKS: Work[] = [
  {
    name: "Payload Monitoring System",
    meta: "2025 · UI/UX Designer",
    note: {
      en: "An in-cab app for vehicle-mounted payload monitoring on a rugged tablet, for Lacak.io. The case study is a live prototype you can tap through.",
      id: "Aplikasi di kabin kendaraan untuk memantau muatan di tablet rugged, untuk Lacak.io. Studi kasusnya berupa prototype yang bisa langsung dicoba.",
    },  {
    name: "AHU Online",
    meta: "[year] · [your role]",
    note: {
      en: "[One or two lines on the problem you solved for this public legal-services platform.]",
      id: "[Satu atau dua kalimat tentang masalah yang kamu selesaikan di platform layanan hukum publik ini.]",
    },
    tags: ["UX", "public sector", "documentation"],
    rot: -0.6,
  },
  {
    name: "ResponApp",
    meta: "[year] · [your role]",
    note: {
      en: "[One or two lines on the brand identity system and what it changed.]",
      id: "[Satu atau dua kalimat tentang sistem identitas brand dan dampaknya.]",
    },
    tags: ["brand identity", "visual design"],
    rot: 0.5,
    href: "/work/responapp/",
  },
  {
    name: "Datahive",
    meta: "[year] · [your role]",
    note: {
      en: "[One or two lines on the landing page audit and the outcome.]",
      id: "[Satu atau dua kalimat tentang audit landing page dan hasilnya.]",
    },
    tags: ["audit", "landing page"],
    rot: 0.4,
    href: "/work/datahive/",
  },

    tags: ["in-cab app", "dashboard", "prototype"],
    rot: -0.5,
    href: "/work/payload-monitoring/",
  },
];

const COPY = {
  en: {
    back: "← back to my desk",
    title: "Selected Works",
    intro:
      "A few things I have designed, untangled and written down. Each one is a little different, but all of them had real people on the other side of the screen.",
    cover: "[cover image]",
    read: "read the case study →",
    soon: "case study coming soon",
  },
  id: {
    back: "← balik ke mejaku",
    title: "Karya Pilihan",
    intro:
      "Beberapa hal yang pernah aku desain, urai, dan tuliskan. Masing-masing sedikit berbeda, tapi semuanya punya orang sungguhan di balik layar.",
    cover: "[gambar cover]",
    read: "baca studi kasusnya →",
    soon: "studi kasus segera hadir",
  },
};

/** Title letters hop on hover; words stay grouped so line breaks and spaces behave. */
function HopTitle({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <h1 className="wk-title" aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} className="wk-word" aria-hidden="true">
          {Array.from(w).map((ch, ci) => (
            <span key={ci} className="wk-lt">
              {ch}
            </span>
          ))}
          {wi < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h1>
  );
}

export default function WorksDesk() {
  const { lang } = useLang();
  const c = COPY[lang];

  return (
    <main className="dk-page wk-page">
      <section className="wk-box">
        <Link href="/" className="wk-back">
          {c.back}
        </Link>
        <HopTitle text={c.title} />
        <p className="wk-intro">{c.intro}</p>

        <div className="wk-grid">
          {WORKS.map((w) => {
            const inner = (
              <>
                <span className="wk-cover">{c.cover}</span>
                <span className="wk-head">
                  <span className="wk-name">{w.name}</span>
                  <span className="wk-meta">{w.meta}</span>
                </span>
                <span className="wk-note">{w.note[lang]}</span>
                <span className="wk-tags">
                  {w.tags.map((t) => (
                    <span key={t} className="wk-tag">
                      {t}
                    </span>
                  ))}
                </span>
                <span className={w.href ? "wk-cta" : "wk-cta wk-soon"}>{w.href ? c.read : c.soon}</span>
              </>
            );
            return w.href ? (
              <Link key={w.name} href={w.href} className="wk-card" style={{ rotate: `${w.rot}deg` }}>
                {inner}
              </Link>
            ) : (
              <div key={w.name} className="wk-card wk-card-static" style={{ rotate: `${w.rot}deg` }}>
                {inner}
              </div>
            );
          })}
        </div>
      </section>
      <footer className="dk-footer">{deskCopy[lang].footer}</footer>
    </main>
  );
}
