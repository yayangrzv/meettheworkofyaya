"use client";

import Image from "next/image";
import { useRef } from "react";
import { useMotionValue, useSpring } from "framer-motion";
import { useLang } from "@/lib/lang-context";
import { heroCopy, artifactCards } from "@/lib/data";
import ArtifactCard from "./ArtifactCard";

const GRAIN_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
  );

export default function Hero() {
  const { lang, t } = useLang();
  const fieldRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, { stiffness: 60, damping: 20, mass: 0.4 });
  const mouseY = useSpring(rawY, { stiffness: 60, damping: 20, mass: 0.4 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = fieldRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(relX * 26);
    rawY.set(relY * 26);
  }

  function handleMouseLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  const lines = heroCopy[lang];
  const highlightIndex = 2;

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-28 [@media(max-height:780px)]:min-h-0 [@media(max-height:780px)]:py-24 sm:px-6"
    >
      <div className="hero-blobs" aria-hidden="true">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-blob hero-blob-3" />
      </div>
      <div className="hero-flat-wash" aria-hidden="true" />
      <div
        className="grain-overlay"
        aria-hidden="true"
        style={{ backgroundImage: `url("${GRAIN_SVG}")` }}
      />

      {/* Floating artifact field — desktop only */}
      <div
        ref={fieldRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="absolute inset-0 hidden min-[1180px]:block"
        aria-hidden="true"
      >
        {artifactCards.map((card, i) => (
          <ArtifactCard key={i} {...card} mouseX={mouseX} mouseY={mouseY} />
        ))}
      </div>

      {/* Pinned corner cards — mobile / tablet fallback */}
      <div className="pointer-events-none absolute inset-0 min-[1180px]:hidden" aria-hidden="true">
        <div className="glass absolute right-4 top-24 h-16 w-16 rotate-6 !rounded-xl opacity-80 sm:right-8" />
        <div className="glass absolute bottom-28 left-4 h-14 w-14 -rotate-6 !rounded-xl opacity-80 sm:left-8" />
      </div>

      {/* Centered content */}
      <div className="relative z-[1] mx-auto flex w-full max-w-[640px] flex-col items-center gap-6 text-center">
        <span className="fade-up glass rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-wide text-mut">
          {lang === "en" ? "still building" : "masih dikerjakan"}
        </span>

        <div
          className="fade-up w-full overflow-hidden rounded-2xl border border-black/10 shadow-xl"
          style={{ animationDelay: "0.1s", background: "#faf7f0" }}
        >
          <div
            className="relative flex items-center justify-center gap-2 border-b border-black/5 px-4 py-2.5"
            style={{ background: "#f1ede4" }}
          >
            <span className="absolute left-4 flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#e0a09a" }} />
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#e2cf9a" }} />
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#a9c4a4" }} />
            </span>
            <span className="text-xs text-[#7a7466]">📄 notes</span>
          </div>

          <div className="space-y-3 px-6 py-6 text-left text-[15px] leading-relaxed text-[#3a362e] sm:px-8 sm:py-7">
            {lines.map((line, i) =>
              i === highlightIndex ? (
                <p key={i} className="font-medium text-[#2a2620]">
                  <span className="highlight">{line}</span>
                </p>
              ) : (
                <p key={i}>{line}</p>
              )
            )}

            <div className="!mt-5 border-t border-black/10 pt-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/hero-avatar.webp"
                  alt=""
                  width={76}
                  height={76}
                  className="h-9 w-9 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium text-[#2a2620]">Yayang Rahmadina</p>
                  <p className="text-xs text-[#8a8272]">
                    {lang === "en" ? "designer, east java" : "desainer, jawa timur"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="fade-up flex flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: "0.2s" }}
        >
          <a href="#works" className="btn-primary rounded-full px-5 py-2.5 text-sm font-medium">
            {lang === "en" ? "Selected works" : "Karya terpilih"}
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary rounded-full px-5 py-2.5 text-sm font-medium"
          >
            {t({ en: "Resume, PDF ↓", id: "Resume, PDF ↓" })}
          </a>
          <a
            href="mailto:yayangrahmadina@gmail.com"
            className="btn-secondary rounded-full px-5 py-2.5 text-sm font-medium"
          >
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
