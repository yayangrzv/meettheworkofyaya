"use client";

import { useLang } from "@/lib/lang-context";
import { explorations } from "@/lib/data";
import DeskPage, { DeskSlot } from "./DeskPage";

export default function ExplorationsDesk() {
  const { t } = useLang();
  return (
    <DeskPage
      title={{ en: "Explorations", id: "Eksplorasi" }}
      intro={{
        en: "Side work with no brief: small studies, odd experiments, and things I make just to see what happens.",
        id: "Kerja sampingan tanpa brief: studi kecil, eksperimen iseng, dan hal-hal yang aku buat cuma untuk lihat hasilnya.",
      }}
    >
      <div className="dp-grid">
        {explorations.map((item, i) => (
          <article key={i} className="dp-card" style={{ rotate: `${[-1.2, 1, -0.6, 1.4][i % 4]}deg` }}>
            <DeskSlot label={t(item.slotLabel)} ratio="1 / 1" />
            <h2 className="dp-card-title">{t(item.title)}</h2>
            <p className="dp-card-body">{t(item.description)}</p>
          </article>
        ))}
      </div>
    </DeskPage>
  );
}
