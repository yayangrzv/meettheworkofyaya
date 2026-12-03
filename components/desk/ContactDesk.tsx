"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/lib/lang-context";
import { socialLinks } from "@/lib/data";
import DeskPage from "./DeskPage";

const EMAIL = "yayangrahmadina@gmail.com";
const SOCIALS: { key: keyof typeof socialLinks; label: string }[] = [
  { key: "linkedin", label: "LinkedIn" },
  { key: "dribbble", label: "Dribbble" },
  { key: "behance", label: "Behance" },
  { key: "medium", label: "Medium" },
];

export default function ContactDesk() {
  const { lang } = useLang();
  const [copied, setCopied] = useState(false);
  const copy = () => {
    try {
      void navigator.clipboard?.writeText(EMAIL);
    } catch {}
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <DeskPage
      title={{ en: "Say hi!", id: "Sapa aku!" }}
      intro={{
        en: "Open for collaborations, freelance projects, or just a chat about design. My inbox is always open.",
        id: "Terbuka untuk kolaborasi, project freelance, atau sekadar ngobrol soal desain. Inbox-ku selalu terbuka.",
      }}
    >
      <div className="dp-contact">
        <a href={`mailto:${EMAIL}`} className="dp-email">
          {EMAIL}
        </a>
        <button type="button" className="dp-pill" onClick={copy}>
          {copied ? (lang === "en" ? "copied ✓" : "tersalin ✓") : lang === "en" ? "copy email" : "salin email"}
        </button>
      </div>
      <div className="dp-pills">
        {SOCIALS.map((s) => (
          <a key={s.key} href={socialLinks[s.key]} target="_blank" rel="noopener noreferrer" className="dp-pill">
            {s.label} ↗
          </a>
        ))}
      </div>
      <p className="dp-note">
        {lang === "en" ? "Prefer something lighter? " : "Mau yang lebih santai? "}
        <Link href="/">{lang === "en" ? "leave a sticky note on my desk →" : "tinggalkan sticky note di mejaku →"}</Link>
      </p>
      <p className="dp-meta dp-loc">📍 Sidoarjo, East Java · GMT+7</p>
    </DeskPage>
  );
}
