"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { useTheme } from "@/lib/theme-context";

const NAV_LINKS: { href: string; label: { en: string; id: string } }[] = [
  { href: "/#works", label: { en: "Works", id: "Karya" } },
  { href: "/#about", label: { en: "About", id: "Tentang" } },
  { href: "/#explorations", label: { en: "Explorations", id: "Eksplorasi" } },
  { href: "/#writing", label: { en: "Writing", id: "Tulisan" } },
  { href: "/#contact", label: { en: "Contact", id: "Kontak" } },
];

export default function Header() {
  const { lang, t, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-20 h-[68px] glass !rounded-none !border-x-0 !border-t-0 border-b">
      <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Home">
          <Image
            src="/images/nav-logo.webp"
            alt="meet the work of yaya"
            width={354}
            height={62}
            priority
            className="h-6 w-auto sm:h-8"
          />
        </Link>

        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <nav
            className="nav-links flex max-w-[38vw] items-center gap-4 overflow-x-auto whitespace-nowrap text-sm sm:max-w-none sm:gap-6"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 text-ink/80 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {t(link.label)}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="btn-secondary rounded-full px-3 py-1.5 font-mono text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              aria-label="Toggle language"
            >
              {lang.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="btn-secondary rounded-full px-3 py-1.5 font-mono text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              aria-label="Toggle theme"
            >
              {theme === "light" ? "DARK" : "LIGHT"}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
