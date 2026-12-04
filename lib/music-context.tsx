"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import MixtapePlayer from "@/components/desk/MixtapePlayer";

type Mode = "off" | "open" | "mini";
type MusicValue = { mode: Mode; open: () => void; dock: () => void; close: () => void };

const MusicContext = createContext<MusicValue | null>(null);

/**
 * Keeps the mixtape player alive across pages: it lives in the root layout, so
 * moving between the home desk and a case study doesn't stop the song.
 */
export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("off");
  const dock = useCallback(() => setMode((m) => (m === "open" ? "mini" : m)), []);
  const open = useCallback(() => {
    setMode("open");
    // Lets the desk close its own popups (and the phone menu) so nothing stacks.
    window.dispatchEvent(new CustomEvent("yaya:overlay", { detail: "music" }));
  }, []);
  const close = useCallback(() => setMode("off"), []);

  // Any other popup (laptop, note, strip, dialogue, phone menu) or Escape tucks the player into its dock.
  useEffect(() => {
    const onOverlay = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== "music") dock();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dock();
    window.addEventListener("yaya:overlay", onOverlay);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("yaya:overlay", onOverlay);
      window.removeEventListener("keydown", onKey);
    };
  }, [dock]);

  // A new page: keep playing, out of the way.
  const pathname = usePathname();
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    dock();
  }, [pathname, dock]);

  const value = useMemo(() => ({ mode, open, dock, close }), [mode, open, dock, close]);
  return (
    <MusicContext.Provider value={value}>
      {children}
      {mode !== "off" && <MixtapePlayer mode={mode} onMinimize={dock} onExpand={open} onClose={close} />}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used inside MusicProvider");
  return ctx;
}
