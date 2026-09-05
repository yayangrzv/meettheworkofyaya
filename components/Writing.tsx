"use client";

import { useLang } from "@/lib/lang-context";
import { writingPosts } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Writing() {
  const { lang, t } = useLang();

  return (
    <section id="writing" className="scroll-mt-[68px] border-t border-line">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeader
          eyebrow={lang === "en" ? "05 — Writing" : "05 — Tulisan"}
          right={
            <a
              href="https://medium.com/@yayangrzv"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              medium.com/@yayangrzv ↗
            </a>
          }
        />
        <div className="mt-4">
          {writingPosts.map((post, i) => (
            <a
              key={i}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 border-b border-line py-6 transition-colors hover:bg-[var(--glass)] sm:flex-row sm:items-center sm:gap-8"
            >
              <span className="font-mono text-xs text-mut sm:w-14 sm:shrink-0">{post.date}</span>
              <div className="flex-1">
                <h3 className="font-medium tracking-[-0.02em] group-hover:text-[var(--accent)]">
                  {t(post.title)}
                </h3>
                <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-sub">
                  {t(post.excerpt)}
                </p>
              </div>
              <span className="font-mono text-xs text-mut sm:w-14 sm:shrink-0 sm:text-right">
                {post.readTime}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
