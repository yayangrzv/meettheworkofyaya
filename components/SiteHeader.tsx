"use client";

/* eslint-disable @next/next/no-img-element -- static export with unoptimized images */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/lang-context";
import { useTheme } from "@/lib/theme-context";
import { deskCopy } from "@/lib/desk-copy";

/**
 * Header for every page. On the homepage the desk lamp is the theme switch,
 * so a small lamp button only appears on the other pages.
 */
export default function SiteHeader() {
  const { lang, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const onHome = pathname === "/" || pathname === "";
  const c = deskCopy[lang];

  return (
    <header className="dk-header">
      <Link href="/" className="dk-brand" aria-label="Home">
        <img src="/images/desk/avatar_sticker.webp" alt="" width={40} height={40} />
        <span>yayang rahmadina</span>
      </Link>

      <nav className="dk-nav" aria-label="Primary">
        <Link href="/works/" className="dk-navlink">
          {c.works}
        </Link>
        {!onHome && (
          <button
            type="button"
            onClick={toggleTheme}
            className="dk-navbtn"
            aria-label={theme === "light" ? "Turn the lamp off (dark mode)" : "Turn the lamp on (light mode)"}
            title={theme === "light" ? "lights off" : "lights on"}
          >
            {theme === "light" ? "🌙" : "💡"}
          </button>
        )}
        <button type="button" onClick={toggleLang} className="dk-navbtn" aria-label={c.langLabel} title={c.langLabel}>
          <span aria-hidden="true">{lang === "en" ? "🇮🇩" : "🇬🇧"}</span>
          {lang === "en" ? "ID" : "EN"}
        </button>
      </nav>
    </header>
  );
}
