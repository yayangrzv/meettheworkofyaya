"use client";

import { useState } from "react";
import { useLang } from "@/lib/lang-context";
import { deskCopy } from "@/lib/desk-copy";

const EMOJI = ["🔍", "💡", "✂️", "📦"];
const TEXT = {
  en: { hint: "tap to flip ↻", back: "↺ flip back", see: "See an example", desc: "Back to the description", ph: "[process image]", cap: "[one line about this step]" },
  id: { hint: "klik untuk balik ↻", back: "↺ balik lagi", see: "Lihat contoh", desc: "Kembali ke penjelasan", ph: "[gambar proses]", cap: "[keterangan singkat langkah ini]" },
};

/** "How I work": four cards in the dialog-box style; each flips to show an example (placeholders for now). */
export default function HowIWork() {
  const { lang } = useLang();
  const c = deskCopy[lang];
  const x = TEXT[lang];
  const [flips, setFlips] = useState<Record<number, boolean>>({});

  return (
    <div className="hw">
      <h2 className="dk-label">{c.bio.steps}</h2>
      <div className="hw-grid">
        {c.bio.stepList.map((st, i) => {
          const on = !!flips[i];
          return (
            <article key={st.n} className={`hw-card hw-c${i}${on ? " flipped" : ""}`}>
              <button
                type="button"
                className="hw-inner"
                aria-pressed={on}
                aria-label={`${on ? x.desc : x.see}: ${st.title}`}
                onClick={() => setFlips((f) => ({ ...f, [i]: !f[i] }))}
              >
                <span className="hw-face">
                  <span className="hw-emo" aria-hidden="true">
                    {EMOJI[i]}
                  </span>
                  <span className="hw-title">{st.title}</span>
                  <span className="hw-body">{st.body}</span>
                  <span className="hw-hint" aria-hidden="true">
                    {x.hint}
                  </span>
                </span>
                <span className="hw-face hw-back" aria-hidden={!on}>
                  <span className="hw-ph">{x.ph}</span>
                  <span className="hw-cap">{x.cap}</span>
                  <span className="hw-hint" aria-hidden="true">
                    {x.back}
                  </span>
                </span>
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
