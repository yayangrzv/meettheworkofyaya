"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang-context";

/** Wraps the older section components so they sit on the desk-page background, with a way back to the desk. */
export default function SubpageShell({ children }: { children: React.ReactNode }) {
  const { lang } = useLang();
  return (
    <main className="dk-subpage">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <Link href="/" className="dk-back">
          {lang === "en" ? "← back to my desk" : "← balik ke mejaku"}
        </Link>
      </div>
      {children}
    </main>
  );
}
