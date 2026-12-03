"use client";

/* eslint-disable @next/next/no-img-element -- static export with unoptimized images */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/lang-context";

type Key = "dash" | "brand" | "game" | "doodle" | "net";
type Seg = string | { k: Key; icon: string; text: string };

const EMAIL = "yayangrahmadina@gmail.com";
const IMG = "/images/desk";

const COPY = {
  en: {
    hi: "Hey, I'm",
    region: "East Java",
    copyLabel: "Copy Yaya's email",
    tagHover: "click to copy email",
    tagCopied: "email copied ✓",
    segs: [
      "At my last job, I spent most days designing ",
      { k: "dash", icon: "🚚", text: "dashboards & transport apps" },
      ". I also love doing ",
      { k: "brand", icon: "🎨", text: "branding explorations" },
      " for digital products. I studied ",
      { k: "game", icon: "🎮", text: "Game Technology" },
      " and drifted away from it, but this site is me slowly relearning it. Outside of work, I ",
      { k: "doodle", icon: "✏️", text: "casually doodle for fun" },
      " and hang out on ",
      { k: "net", icon: "🌐", text: "the internet" },
      ".",
    ] as Seg[],
    pv: {
      dash: "Payload Monitoring System · Lacak.io",
      dashLink: "see the case study →",
      brand: "Logos, palettes and type systems for digital products",
      game: "D4 Game Technology · PENS, 2016 - 2020",
      doodle: "Just for-fun doodles, nothing pro ✌️",
    },
  },
  id: {
    hi: "Halo, aku",
    region: "Jawa Timur",
    copyLabel: "Salin email Yaya",
    tagHover: "klik untuk salin email",
    tagCopied: "email tersalin ✓",
    segs: [
      "Di tempat kerja sebelumnya, hari-hariku banyak diisi mendesain ",
      { k: "dash", icon: "🚚", text: "dashboard & aplikasi transportasi" },
      ". Aku juga suka bikin ",
      { k: "brand", icon: "🎨", text: "eksplorasi branding" },
      " untuk produk digital. Aku kuliah ",
      { k: "game", icon: "🎮", text: "Teknologi Game" },
      " dan sempat menjauh darinya, tapi site ini caraku pelan-pelan belajar lagi. Di luar kerja, aku ",
      { k: "doodle", icon: "✏️", text: "suka iseng corat-coret" },
      " dan nongkrong di ",
      { k: "net", icon: "🌐", text: "internet" },
      ".",
    ] as Seg[],
    pv: {
      dash: "Payload Monitoring System · Lacak.io",
      dashLink: "lihat studi kasusnya →",
      brand: "Logo, palet warna, dan tipografi untuk produk digital",
      game: "D4 Teknologi Game · PENS, 2016 - 2020",
      doodle: "Coretan iseng, bukan karya profesional ✌️",
    },
  },
};

/** "Hey, I'm Yaya." intro: highlighted phrases show a small, context preview on hover, focus or tap. */
export default function IntroBlock() {
  const { lang } = useLang();
  const c = COPY[lang];
  const box = useRef<HTMLDivElement>(null);
  const hideT = useRef<number | undefined>(undefined);
  const tagT = useRef<number | undefined>(undefined);
  const [prev, setPrev] = useState<{ k: Key; x: number; y: number } | null>(null);
  const [tag, setTag] = useState<"size" | "hover" | "copied">("size");
  const [widths, setWidths] = useState<Record<string, number>>({});
  const [nameSize, setNameSize] = useState("");

  // Ruler labels: measure each highlight (and the name box) once fonts are ready and when the language changes.
  useEffect(() => {
    const measure = () => {
      const el = box.current;
      if (!el) return;
      const w: Record<string, number> = {};
      el.querySelectorAll<HTMLElement>("[data-hl]").forEach((n) => {
        w[n.dataset.hl as string] = Math.round(n.getBoundingClientRect().width);
      });
      setWidths(w);
      const nb = el.querySelector<HTMLElement>(".in-name");
      if (nb) setNameSize(`${Math.round(nb.offsetWidth)} × ${Math.round(nb.offsetHeight)}`);
    };
    const t = window.setTimeout(measure, 120);
    document.fonts?.ready.then(measure).catch(() => {});
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [lang]);

  useEffect(
    () => () => {
      window.clearTimeout(hideT.current);
      window.clearTimeout(tagT.current);
    },
    []
  );

  const show = (k: Key, target: HTMLElement) => {
    window.clearTimeout(hideT.current);
    const el = box.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    const r = target.getBoundingClientRect();
    const half = k === "net" ? 110 : 125;
    const x = Math.max(half, Math.min(b.width - half, r.left - b.left + r.width / 2));
    setPrev({ k, x: Math.round(x), y: Math.round(r.top - b.top) });
  };
  const hide = () => {
    window.clearTimeout(hideT.current);
    hideT.current = window.setTimeout(() => setPrev(null), 160);
  };
  const keep = () => window.clearTimeout(hideT.current);

  const copyEmail = () => {
    try {
      void navigator.clipboard?.writeText(EMAIL);
    } catch {}
    window.clearTimeout(tagT.current);
    setTag("copied");
    tagT.current = window.setTimeout(() => setTag("size"), 1800);
  };

  const tagText = tag === "copied" ? c.tagCopied : tag === "hover" ? c.tagHover : nameSize || "Yaya";

  return (
    <div id="intro" ref={box} className={`in-intro${prev ? " in-focus" : ""}`} onMouseLeave={hide}>
      <p className="in-p">
        <span className="in-dim">{c.hi}</span>{" "}
        <button
          type="button"
          className="in-name"
          onClick={copyEmail}
          onMouseEnter={() => tag !== "copied" && setTag("hover")}
          onMouseLeave={() => tag !== "copied" && setTag("size")}
          aria-label={c.copyLabel}
        >
          <span className="in-tag" aria-hidden="true">
            {tagText}
          </span>
          <span className="in-sr" role="status">
            {tag === "copied" ? c.tagCopied : ""}
          </span>
          Yaya.
          <i className="c1" />
          <i className="c2" />
          <i className="c3" />
          <i className="c4" />
        </button>{" "}
        <span className="in-dim in-loc">
          <span aria-hidden="true">📍</span> Sidoarjo{" "}
          <span className="in-coords" aria-hidden="true">
            7.4478° S
            <br />
            112.7183° E
          </span>{" "}
          {c.region}.
        </span>{" "}
        {c.segs.map((sg, i) =>
          typeof sg === "string" ? (
            <span key={i} className="in-dim">
              {sg}
            </span>
          ) : (
            <span
              key={i}
              data-hl={sg.k}
              data-w={widths[sg.k] ?? ""}
              tabIndex={0}
              role="button"
              className={`in-hl${prev?.k === sg.k ? " on" : ""}`}
              onMouseEnter={(e) => show(sg.k, e.currentTarget)}
              onFocus={(e) => show(sg.k, e.currentTarget)}
              onClick={(e) => show(sg.k, e.currentTarget)}
              onBlur={hide}
            >
              <span className="in-icon" aria-hidden="true">
                {sg.icon}
              </span>
              {sg.text}
            </span>
          )
        )}
      </p>

      {prev && (
        <div className="in-pv" style={{ left: prev.x, top: prev.y }} onMouseEnter={keep} onMouseLeave={hide}>
          {prev.k === "dash" && (
            <div className="in-card">
              <div className="in-mini in-dark">
                <small>Payload</small>
                <b className="in-big">24.6 t</b>
                <span className="in-meter">
                  <i />
                </span>
                <small>Trip 3 · Return</small>
              </div>
              <p>{c.pv.dash}</p>
              <Link className="in-link" href="/work/payload-monitoring/">
                {c.pv.dashLink}
              </Link>
            </div>
          )}
          {prev.k === "brand" && (
            <div className="in-card">
              <div className="in-brand">
                <span style={{ background: "#1565e0" }} />
                <span style={{ background: "#ff6b4a" }} />
                <span style={{ background: "#ffd166" }} />
                <span style={{ background: "#1d2433" }} />
                <b>Aa</b>
              </div>
              <p>{c.pv.brand}</p>
            </div>
          )}
          {prev.k === "game" && (
            <div className="in-card">
              <div className="in-game">
                <span className="in-px">PRESS START</span>
                <span className="in-pad">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <p>{c.pv.game}</p>
            </div>
          )}
          {prev.k === "doodle" && (
            <div className="in-card">
              <div className="in-stick">
                <img src={`${IMG}/lamp_warm.webp`} alt="Lamp sticker" />
                <img src={`${IMG}/plant_warm.webp`} alt="Plant sticker" />
                <img src={`${IMG}/coffee_warm.webp`} alt="Iced latte sticker" />
              </div>
              <p>{c.pv.doodle}</p>
            </div>
          )}
          {prev.k === "net" && (
            <div className="in-net">
              <a href="https://linkedin.com/in/yayang-rahmadina" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM10 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06C21.6 9.04 22 11.5 22 14.7V21h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.16 1.46-2.16 2.96V21H10z" />
                </svg>
              </a>
              <a href="https://dribbble.com/yayangrzv" target="_blank" rel="noopener noreferrer" aria-label="Dribbble" title="Dribbble">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="9.5" />
                  <path d="M5 5.5c4 3.5 9 5 15 4.5M3 13c6-1.5 12-.5 17 4M8.5 3.2c3 4 5.5 10 6.5 18" />
                </svg>
              </a>
              <a href={`mailto:${EMAIL}`} aria-label="Email" title="Email">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3.5 6 8.5 7 8.5-7" />
                </svg>
              </a>
              <Link href="/works/" aria-label="Selected Works" title="Selected Works">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                </svg>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
