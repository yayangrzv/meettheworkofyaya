"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/lang-context";

/**
 * Shows that a page is on its way: a thin bar at the top as soon as an internal link is clicked,
 * plus a small handwritten note if it takes more than a moment.
 */
export default function NavProgress() {
  const pathname = usePathname();
  const { lang } = useLang();
  const [state, setState] = useState<"idle" | "busy" | "slow">("idle");
  const slowT = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const norm = (p: string) => p.replace(/\/+$/, "") || "/";
      if (norm(url.pathname) === norm(window.location.pathname)) return;
      setState("busy");
      window.clearTimeout(slowT.current);
      slowT.current = window.setTimeout(() => setState((s) => (s === "busy" ? "slow" : s)), 450);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // A new page has arrived: hide the indicator.
  useEffect(() => {
    window.clearTimeout(slowT.current);
    setState("idle"); // eslint-disable-line react-hooks/set-state-in-effect
  }, [pathname]);

  if (state === "idle") return null;
  return (
    <>
      <div className="np-bar" aria-hidden="true" />
      {state === "slow" && (
        <div className="np-note" role="status">
          <span className="np-pencil" aria-hidden="true">
            ✏️
          </span>
          {lang === "en" ? "opening the page…" : "lagi membuka halaman…"}
        </div>
      )}
    </>
  );
}
