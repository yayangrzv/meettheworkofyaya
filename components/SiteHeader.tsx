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
          <svg width="30" height="25" viewBox="0 0 80 67" aria-hidden="true">
            <path d="M3 9a5 5 0 0 1 5-5h20l6 6h38a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" fill="#3d9cec" />
            <rect x="3" y="20" width="74" height="44" rx="5" fill="#5bb8f8" />
          </svg>
          {c.works}
        </Link>
        {onHome ? (
          <button type="button" className="dk-navlink" onClick={() => window.dispatchEvent(new Event("yaya:hi"))}>
            <img src="/images/desk/avatar_sticker.webp" alt="" width={30} height={30} />
            {c.about}
          </button>
        ) : (
          <Link href="/#hi" className="dk-navlink">
            <img src="/images/desk/avatar_sticker.webp" alt="" width={30} height={30} />
            {c.about}
          </Link>
        )}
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
