"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { deskCopy } from "@/lib/desk-copy";
import type { Localized } from "@/lib/types";

/** Page frame in the desk style: dashed box, handwritten title, italic intro, footer. */
export default function DeskPage({
  title,
  intro,
  back,
  children,
}: {
  title: Localized | string;
  intro?: Localized;
  back?: { href: string; label: Localized };
  children: React.ReactNode;
}) {
  const { lang } = useLang();
  const backTo = back ?? { href: "/", label: { en: "← back to my desk", id: "← balik ke mejaku" } };
  return (
    <main className="dk-page">
      <section className="wk-box">
        <Link href={backTo.href} className="wk-back">
          {backTo.label[lang]}
        </Link>
        <h1 className="dp-title">{typeof title === "string" ? title : title[lang]}</h1>
        {intro && <p className="wk-intro">{intro[lang]}</p>}
        {children}
      </section>
      <footer className="dk-footer">{deskCopy[lang].footer}</footer>
    </main>
  );
}

/** Dashed, handwritten placeholder for an image Yaya will add later. */
export function DeskSlot({ label, ratio = "4 / 3" }: { label: string; ratio?: string }) {
  return (
    <span className="dp-slot" style={{ aspectRatio: ratio }}>
      [{label.toLowerCase()}]
    </span>
  );
}
