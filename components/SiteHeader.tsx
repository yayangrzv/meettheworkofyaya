"use client";

/* eslint-disable @next/next/no-img-element -- static export with unoptimized images */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);
  const [scrolled, setScrolled] = useState(false);

  // Opening something on the desk closes the phone menu, and opening the menu closes the desk overlays.
  useEffect(() => {
    const onOverlay = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== "menu") setMenuOpen(false);
    };
    window.addEventListener("yaya:overlay", onOverlay);
    return () => window.removeEventListener("yaya:overlay", onOverlay);
  }, []);
  const toggleMenu = () => {
    if (!menuOpen) window.dispatchEvent(new CustomEvent("yaya:overlay", { detail: "menu" }));
    setMenuOpen(!menuOpen);
  };

  // Glass pill once the page has scrolled a little.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goAbout = () => {
    const el = document.getElementById("intro");
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    el.classList.remove("in-wave");
    void el.offsetWidth;
    el.classList.add("in-wave");
  };

  return (
    <header className={`dk-header${scrolled ? " dk-glass" : ""}`}>
      <Link href="/" className="dk-brand" aria-label="Home">
        <img src="/images/desk/avatar_sticker.webp" alt="" width={40} height={40} />
        <span>yayang rahmadina</span>
      </Link>

      <button
        type="button"
        className="dk-burger"
        onClick={toggleMenu}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="dk-nav"
      >
        <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          {menuOpen ? (
            <path d="M7 7c5 4 9 9 14 14M21 7c-5 4-9 9-14 14" />
          ) : (
            <path d="M5 8c6-1 12 1 18-.5M5 14.5c6-.8 12 .8 18-.3M5 21c6-1 12 .6 18-.4" />
          )}
        </svg>
      </button>

      <nav id="dk-nav" className={`dk-nav${menuOpen ? " dk-nav-open" : ""}`} aria-label="Primary" onClick={(e) => { if ((e.target as HTMLElement).closest("a,button")) close(); }}>
        <Link href="/works/" className="dk-navlink">
          <svg width="30" height="25" viewBox="0 0 80 67" aria-hidden="true">
            <path d="M3 9a5 5 0 0 1 5-5h20l6 6h38a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" fill="#3d9cec" />
            <rect x="3" y="20" width="74" height="44" rx="5" fill="#5bb8f8" />
          </svg>
          {c.works}
        </Link>
        {onHome ? (
          <button type="button" className="dk-navlink" onClick={goAbout}>
            <img src="/images/desk/avatar_sticker.webp" alt="" width={30} height={30} />
            {c.about}
          </button>
        ) : (
          <Link href="/about/" className="dk-navlink">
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
