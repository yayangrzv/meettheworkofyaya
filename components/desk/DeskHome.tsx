"use client";

/* eslint-disable @next/next/no-img-element -- static export with unoptimized images; plain <img> keeps the layered stickers simple */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/lang-context";
import IntroBlock from "./IntroBlock";
import HowIWork from "./HowIWork";
import MixtapePlayer from "./MixtapePlayer";
import { useTheme } from "@/lib/theme-context";
import { deskCopy } from "@/lib/desk-copy";

const IMG = "/images/desk";

type BoardNote = { id: number; text: string; author: string; color: string };
type Turnstile = { render: (el: HTMLElement, opts: Record<string, unknown>) => string; reset: (id?: string) => void };

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const FOLDERS: { label: string; href?: string; papers?: boolean; app?: boolean }[] = [
  { label: "Selected Works", href: "/works/", papers: true },
  { label: "About Me", href: "/about/" },
  { label: "Contact", href: "/contact/" },
  { label: "Explorations", href: "/explorations/" },
  { label: "Writing", href: "/writing/" },
  { label: "Mixtape.exe", app: true },
  { label: "Floaties.zip" },
];

const FLOATIES = ["✨", "💖", "🎨", "📸", "🌼", "🪴", "☕", "✎"];

/** A pair of stickers: the warm one shows with the lamp on, the mono one with it off. */
function Duo({ name, flip }: { name: string; flip?: boolean }) {
  return (
    <span className={`dk-duo${flip ? " dk-flip" : ""}`}>
      <img className="dk-w" src={`${IMG}/${name}_warm.webp`} alt="" draggable={false} />
      <img className="dk-m" src={`${IMG}/${name}_mono.webp`} alt="" draggable={false} />
    </span>
  );
}

function FolderIcon({ papers }: { papers?: boolean }) {
  return (
    <svg width="72" height="60" viewBox="0 0 80 67" aria-hidden="true">
      <path d="M3 9a5 5 0 0 1 5-5h20l6 6h38a5 5 0 0 1 5 5v44a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" fill="#3d9cec" />
      {papers && (
        <>
          <rect x="11" y="9" width="58" height="26" rx="2" fill="#fff" stroke="#cfd8e3" />
          <rect x="16" y="14" width="30" height="2" fill="#9fb3c8" />
          <rect x="16" y="19" width="42" height="2" fill="#c9d4e0" />
        </>
      )}
      <rect x="3" y="20" width="74" height="44" rx="5" fill="#5bb8f8" />
      <rect x="3" y="20" width="74" height="2" fill="#86ccfb" />
    </svg>
  );
}

/** The mixtape app icon: a little cassette with a lightning sticker. */
function CassetteIcon() {
  return (
    <svg width="72" height="60" viewBox="0 0 80 67" aria-hidden="true">
      <rect x="3" y="8" width="74" height="52" rx="6" fill="#2b2420" />
      <rect x="9" y="13" width="62" height="28" rx="3" fill="#f7a21b" />
      <rect x="9" y="13" width="62" height="7" rx="3" fill="#ffd36b" />
      <rect x="20" y="24" width="40" height="13" rx="6.5" fill="#fffdf9" />
      <circle cx="28" cy="30.5" r="4" fill="#2b2420" />
      <circle cx="52" cy="30.5" r="4" fill="#2b2420" />
      <path d="M18 60l5-12h34l5 12z" fill="#4a3f38" />
      <circle cx="30" cy="54" r="2" fill="#2b2420" />
      <circle cx="50" cy="54" r="2" fill="#2b2420" />
      <path d="M66 2 56 18h7l-5 13 13-18h-8z" fill="#ffd36b" stroke="#2b2420" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

type AudioCtor = typeof AudioContext;

export default function DeskHome() {
  const { lang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const c = deskCopy[lang];
  const lampOn = theme === "light";

  const [bubble, setBubble] = useState("");
  const [laptopOpen, setLaptopOpen] = useState(false);
  // The mixtape player sits on the desk ("open"), docks in a corner ("mini"), or is off.
  const [music, setMusic] = useState<"off" | "open" | "mini">("off");
  const dockMusic = () => setMusic((m) => (m === "open" ? "mini" : m));
  const [stripOpen, setStripOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [noteFrom, setNoteFrom] = useState("");
  const [touched, setTouched] = useState(false);
  const [padTab, setPadTab] = useState<"write" | "board">("write");
  const [board, setBoard] = useState<BoardNote[]>([]);
  const [boardState, setBoardState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [sending, setSending] = useState(false);
  const tsBox = useRef<HTMLDivElement>(null);
  const tsToken = useRef("");
  const tsId = useRef<string | undefined>(undefined);
  const [sip, setSip] = useState(false);
  const [watering, setWatering] = useState(false);
  const [screen, setScreen] = useState<"design" | "docs">("design");
  const [floaties, setFloaties] = useState<{ e: string; left: number; delay: number; size: number; k: number }[]>([]);
  const [dlg, setDlg] = useState<{ open: boolean; idx: number; chars: number }>({ open: false, idx: 0, chars: 0 });

  const lapRef = useRef<HTMLButtonElement>(null);
  const lapScreenRef = useRef<HTMLSpanElement>(null);
  const hiRef = useRef<() => void>(() => {});
  const timers = useRef<{ bubble?: number; peek?: number; type?: number; misc?: number }>({});
  const audio = useRef<AudioContext | null>(null);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);

  useEffect(() => {
    try {
      const m = localStorage.getItem("yaya-sound") === "off";
      mutedRef.current = m;
      setMuted(m); // eslint-disable-line react-hooks/set-state-in-effect
    } catch {}
  }, []);
  const toggleSound = () => {
    const m = !mutedRef.current;
    mutedRef.current = m;
    setMuted(m);
    try {
      localStorage.setItem("yaya-sound", m ? "off" : "on");
    } catch {}
  };

  // Arcade-style "nye nye" voice: a short square blip per syllable, pitch nudged by the letter.
  const blip = (ch?: string) => {
    if (mutedRef.current || !ch || !/[a-z0-9]/i.test(ch)) return;
    try {
      const AC: AudioCtor | undefined =
        window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext;
      if (!AC) return;
      audio.current ??= new AC();
      const ac = audio.current;
      if (ac.state === "suspended") void ac.resume();
      const t = ac.currentTime;
      const f = 520 + (ch.toLowerCase().charCodeAt(0) % 7) * 34 + Math.random() * 30;
      const o = ac.createOscillator();
      const g = ac.createGain();
      const lp = ac.createBiquadFilter();
      o.type = "square";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.82, t + 0.07);
      lp.type = "lowpass";
      lp.frequency.value = 2200;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
      o.connect(lp);
      lp.connect(g);
      g.connect(ac.destination);
      o.start(t);
      o.stop(t + 0.09);
    } catch {}
  };

  const say = useCallback((text: string, ms = 2400) => {
    window.clearTimeout(timers.current.bubble);
    setBubble(text);
    timers.current.bubble = window.setTimeout(() => setBubble(""), ms);
  }, []);

  // Laptop screen gently alternates between a design file and a doc.
  useEffect(() => {
    const id = window.setInterval(() => setScreen((s) => (s === "design" ? "docs" : "design")), 4200);
    return () => window.clearInterval(id);
  }, []);

  // The laptop screen is drawn in the sticker's own 468px space, then scaled to the laptop's real width.
  useEffect(() => {
    const btn = lapRef.current;
    const scr = lapScreenRef.current;
    if (!btn || !scr) return;
    const fit = () => scr.style.setProperty("--k", String(btn.offsetWidth / 468));
    fit();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(fit);
    ro.observe(btn);
    return () => ro.disconnect();
  }, []);

  // "About Me" in the header says hi through the story dialogue.
  useEffect(() => {
    const onHi = () => hiRef.current();
    window.addEventListener("yaya:hi", onHi);
    const t = window.location.hash === "#hi" ? window.setTimeout(onHi, 300) : undefined;
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("yaya:hi", onHi);
    };
  }, []);


  useEffect(() => {
    const t = timers.current;
    return () => {
      window.clearTimeout(t.bubble);
      window.clearTimeout(t.peek);
      window.clearTimeout(t.misc);
      window.clearInterval(t.type);
    };
  }, []);

  // Close popups with Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setLaptopOpen(false);
      setStripOpen(false);
      setNoteOpen(false);
      setMusic((m) => (m === "open" ? "mini" : m));
      window.clearInterval(timers.current.type);
      setDlg((d) => ({ ...d, open: false }));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ---------- dialogue ---------- */
  // Only one overlay at a time (laptop, strip, note, dialogue, or the header menu on phones).
  const only = (name: "laptop" | "strip" | "note" | "dlg" | "music") => {
    // The player keeps playing: it only steps aside into its corner dock.
    if (name !== "music") dockMusic();
    if (name !== "laptop") setLaptopOpen(false);
    if (name !== "strip") setStripOpen(false);
    if (name !== "note") setNoteOpen(false);
    if (name !== "dlg") {
      window.clearInterval(timers.current.type);
      setDlg((d) => (d.open ? { ...d, open: false } : d));
    }
    window.dispatchEvent(new CustomEvent("yaya:overlay", { detail: name }));
  };
  useEffect(() => {
    const onOverlay = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== "menu") return;
      setMusic((m) => (m === "open" ? "mini" : m));
      setLaptopOpen(false);
      setStripOpen(false);
      setNoteOpen(false);
      window.clearInterval(timers.current.type);
      setDlg((d) => (d.open ? { ...d, open: false } : d));
    };
    window.addEventListener("yaya:overlay", onOverlay);
    return () => window.removeEventListener("yaya:overlay", onOverlay);
  }, []);

  const typeLine = (idx: number) => {
    if (!dlg.open) only("dlg");
    window.clearInterval(timers.current.type);
    window.clearTimeout(timers.current.peek);
    setBubble("");
    setDlg({ open: true, idx, chars: 0 });
    const text = c.dialogue[idx];
    const len = text.length;
    let chars = 0;
    let tick = 0;
    timers.current.type = window.setInterval(() => {
      chars = Math.min(len, chars + 2);
      if (tick++ % 3 === 0) blip(text[chars - 1]);
      if (chars >= len) window.clearInterval(timers.current.type);
      setDlg((d) => ({ ...d, chars }));
    }, 24);
  };
  useEffect(() => {
    hiRef.current = () => typeLine(0);
  });
  const closeDlg = () => {
    window.clearInterval(timers.current.type);
    setDlg((d) => ({ ...d, open: false }));
  };
  const line = c.dialogue[dlg.idx] ?? "";
  const lineDone = dlg.chars >= line.length;
  const lastLine = dlg.idx === c.dialogue.length - 1;
  const advance = () => {
    if (!lineDone) {
      window.clearInterval(timers.current.type);
      setDlg((d) => ({ ...d, chars: line.length }));
    } else if (!lastLine) {
      typeLine(dlg.idx + 1);
    }
  };

  /* ---------- desk objects ---------- */
  const toggleLamp = () => {
    playSfx("lamp");
    toggleTheme();
    say(lampOn ? c.lampSayOff : c.lampSayOn, 2000);
  };
  // Short sound effects for the desk; they follow the same mute switch as Yaya's voice.
  const sfx = useRef<Record<string, HTMLAudioElement>>({});
  const playSfx = (name: "slurp" | "bubble" | "book" | "lamp") => {
    if (mutedRef.current) return;
    try {
      const a = (sfx.current[name] ??= new Audio(`/sounds/${name}.mp3`));
      a.volume = 0.7;
      a.currentTime = 0;
      void a.play().catch(() => {});
    } catch {}
  };

  const tapCoffee = () => {
    playSfx("slurp");
    setSip(true);
    say(c.coffee[Math.floor(Math.random() * c.coffee.length)], 2200);
    window.setTimeout(() => setSip(false), 750);
  };
  const waterPlant = () => {
    playSfx("bubble");
    setWatering(true);
    say(c.plant, 2200);
    window.setTimeout(() => setWatering(false), 1000);
  };
  const openMusic = () => {
    only("music");
    setMusic("open");
  };

  const unzip = () => {
    setFloaties(
      Array.from({ length: 22 }, (_, i) => ({
        e: FLOATIES[i % FLOATIES.length],
        left: Math.round(Math.random() * 96),
        delay: Math.random() * 1.2,
        size: 26 + Math.round(Math.random() * 26),
        k: Date.now() + i,
      }))
    );
    window.clearTimeout(timers.current.misc);
    timers.current.misc = window.setTimeout(() => setFloaties([]), 4800);
  };
  const onPeek = () => {
    window.clearTimeout(timers.current.peek);
    timers.current.peek = window.setTimeout(() => {
      if (!dlg.open) say(c.peek, 2600);
    }, 1600);
  };
  const onUnpeek = () => window.clearTimeout(timers.current.peek);

  /* ---------- sticky notes board ---------- */
  const loadBoard = useCallback(async () => {
    setBoardState("loading");
    try {
      const res = await fetch("/api/notes", { cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { notes: BoardNote[] };
      setBoard(data.notes);
      setBoardState("ready");
    } catch {
      setBoardState("error");
    }
  }, []);

  // Load the board the first time the notepad opens.
  useEffect(() => {
    if (noteOpen && boardState === "idle") void loadBoard(); // eslint-disable-line react-hooks/set-state-in-effect
  }, [noteOpen, boardState, loadBoard]);

  // Optional Turnstile check, only when a site key is configured.
  useEffect(() => {
    if (!TURNSTILE_KEY || !noteOpen || padTab !== "write") return;
    const w = window as unknown as { turnstile?: Turnstile };
    const mount = () => {
      if (!w.turnstile || !tsBox.current || tsBox.current.childElementCount) return;
      tsId.current = w.turnstile.render(tsBox.current, {
        sitekey: TURNSTILE_KEY,
        size: "flexible",
        callback: (t: string) => (tsToken.current = t),
        "expired-callback": () => (tsToken.current = ""),
      });
    };
    if (w.turnstile) {
      mount();
      return;
    }
    let script = document.querySelector<HTMLScriptElement>("script[data-turnstile]");
    if (!script) {
      script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.dataset.turnstile = "1";
      document.head.appendChild(script);
    }
    script.addEventListener("load", mount);
    return () => script?.removeEventListener("load", mount);
  }, [noteOpen, padTab]);

  const stickNote = async () => {
    const text = noteText.trim();
    if (!text) {
      say(c.writeFirst, 1800);
      return;
    }
    if (sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text, from: noteFrom.trim() || c.fromPh, token: tsToken.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { notes?: BoardNote[]; error?: string };
      if (!res.ok) {
        const msg = data.error === "too_fast" ? c.noteTooFast : data.error === "rejected" ? c.noteRejected : c.noteFailed;
        say(msg, 2600);
        return;
      }
      if (data.notes) {
        setBoard(data.notes);
        setBoardState("ready");
      }
      setNoteText("");
      setPadTab("board");
      say(c.noteThanks[Math.floor(Math.random() * c.noteThanks.length)]);
    } catch {
      say(c.noteFailed, 2600);
    } finally {
      setSending(false);
      tsToken.current = "";
      const w = window as unknown as { turnstile?: Turnstile };
      if (tsId.current) w.turnstile?.reset(tsId.current);
    }
  };


  return (
    <main className="dk-page">
      <section className="dk-hero">
        <h1 className="dk-title">{c.title}</h1>

        <div className={`dk-deskwrap${touched ? " dk-touched" : ""}`} onPointerEnter={() => setTouched(true)} onPointerDown={() => setTouched(true)} onFocus={() => setTouched(true)}>
          <div className="dk-desk">
            <img className="dk-desk-img" src={`${IMG}/desk.webp`} alt="" draggable={false} />
            <div className="dk-glow" aria-hidden="true">
              <span className="dk-glow-lamp" />
              <span className="dk-glow-screen" />
            </div>

            <button type="button" className="dk-obj" style={{ left: "3.56%", top: "4.92%", width: "27.63%", zIndex: 4 }} onClick={toggleLamp} aria-label={lampOn ? "Turn the desk lamp off" : "Turn the desk lamp on"} aria-pressed={lampOn}>
              <Duo name="lamp" flip />
              <span className="dk-hint" style={{ left: "4%", top: "2%", rotate: "-6deg" }}>{lampOn ? c.lampOn : c.lampOff}</span>
            </button>

            <button type="button" className="dk-obj" style={{ left: "66.69%", top: "4.55%", width: "10.59%", cursor: "zoom-in", zIndex: 5 }} onClick={() => { only("strip"); setStripOpen(true); }} aria-label="Look closer at the photobooth strip">
              <Duo name="frame" />
            </button>

            <button type="button" className="dk-obj dk-sway" style={{ left: "77.97%", top: "4.92%", width: "18.22%", zIndex: 4 }} onClick={waterPlant} aria-label="Water the plant">
              <Duo name="plant" />
              {watering && <span className="dk-drops" aria-hidden="true">💧</span>}
            </button>

            <button type="button" className="dk-obj" style={{ left: "73.47%", top: "39.89%", width: "9.66%" }} onClick={tapCoffee} aria-label="Yaya's iced latte">
              <span className={sip ? "dk-sip" : undefined} style={{ display: "block" }}>
                <Duo name="coffee" />
              </span>
            </button>

            <button type="button" className="dk-obj" style={{ left: "12.8%", top: "55.7%", width: "16.27%", transformOrigin: "0 0", rotate: "-8deg" }} onClick={() => { if (!noteOpen) { only("note"); playSfx("book"); } setNoteOpen((v) => !v); }} aria-label="Write Yaya a sticky note">
              <Duo name="sticky" />
              <span className="dk-hint" style={{ left: "10%", top: "-12%" }}>{c.hintNote}</span>
            </button>

            <button type="button" className="dk-obj" style={{ left: "36.59%", top: "-8.38%", width: "38.44%", transformOrigin: "0 0", rotate: "16.4deg" }} ref={lapRef} onClick={() => { only("laptop"); setLaptopOpen(true); }} aria-label="Open Yaya's laptop to see her folders">
              <Duo name="laptop" />
              <span className="dk-lapspace" ref={lapScreenRef} aria-hidden="true">
              <span className="dk-screen">
                {screen === "design" ? (
                  <span key="design" className="dk-scr dk-scr-design">
                    <span style={{ left: "8%", top: "12%", width: "46%", height: "10%", background: "#1a1a1a" }} />
                    <span style={{ left: "8%", top: "30%", width: "66%", height: "6%", background: "#d2d2d2" }} />
                    <span className="dk-sel" style={{ left: "8%", top: "50%", height: "18%" }} />
                    <span style={{ right: "8%", top: "44%", width: "32%", height: "46%", background: "#e4e4e4", borderRadius: 4 }} />
                    <span className="dk-cur">
                      <svg width="10" height="10" viewBox="0 0 12 12"><path d="M1 1l9 4-4 1.2L4.6 10z" fill="#e94b8a" stroke="#fff" strokeWidth=".8" /></svg>
                      <em>Yaya</em>
                    </span>
                  </span>
                ) : (
                  <span key="docs" className="dk-scr dk-scr-docs">
                    <strong>How to make a form not scary</strong>
                    <i style={{ width: "92%" }} />
                    <i style={{ width: "80%" }} />
                    <i style={{ width: "86%" }} />
                    <span>1. say why you ask<b className="dk-blink" /></span>
                  </span>
                )}
              </span>
              </span>
              <span className="dk-hint" style={{ left: "8%", top: "26%", rotate: "-16.4deg" }}>{c.hintLaptop}</span>
            </button>

          </div>

          <img className="dk-me" src={`${IMG}/backview.webp`} alt="Yaya from behind, sitting at her desk" draggable={false} />
          <button type="button" className="dk-me-hit" onClick={() => typeLine(0)} onPointerEnter={onPeek} onPointerLeave={onUnpeek} aria-label="Say hi to Yaya" />

          {bubble && <p className="dk-bubble" role="status">{bubble}</p>}

          {music !== "off" && (
            <MixtapePlayer
              mode={music}
              onMinimize={() => setMusic("mini")}
              onExpand={openMusic}
              onClose={() => setMusic("off")}
            />
          )}

          {noteOpen && (
            <div className="dk-notepad">
              <button type="button" className="dk-x" onClick={() => setNoteOpen(false)} aria-label="Close the note">×</button>
              <div className="dk-padtabs" role="tablist">
                <button type="button" role="tab" aria-selected={padTab === "write"} onClick={() => setPadTab("write")}>{c.tabWrite}</button>
                <button type="button" role="tab" aria-selected={padTab === "board"} onClick={() => setPadTab("board")}>
                  {c.tabBoard}{boardState === "ready" ? ` (${board.length})` : ""}
                </button>
              </div>
              {padTab === "write" ? (
                <>
                  <label>
                    {c.noteTitle}
                    <input value={noteText} onChange={(e) => setNoteText(e.target.value)} maxLength={60} placeholder={c.notePh} />
                  </label>
                  <label className="dk-from">
                    {c.from}
                    <input value={noteFrom} onChange={(e) => setNoteFrom(e.target.value)} maxLength={20} placeholder={c.fromPh} />
                  </label>
                  {TURNSTILE_KEY && <div ref={tsBox} className="dk-turnstile" />}
                  <button type="button" className="dk-stick" onClick={stickNote} disabled={sending}>{sending ? c.sending : c.stick}</button>
                </>
              ) : (
                <>
                  {boardState === "loading" && <p className="dk-board-msg">{c.boardLoading}</p>}
                  {boardState === "error" && <p className="dk-board-msg">{c.boardError}</p>}
                  {boardState === "ready" && board.length === 0 && <p className="dk-board-msg">{c.boardEmpty}</p>}
                  {board.length > 0 && (
                    <div className="dk-board">
                      {board.map((n, i) => (
                        <div key={n.id} className="dk-board-note" style={{ background: n.color, rotate: `${((n.id * 37) % 7) - 3}deg`, animationDelay: `${i * 30}ms` }}>
                          {n.text}
                          <small>{c.from} {n.author}</small>
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="dk-board-meta">{c.boardMeta}</p>
                </>
              )}
            </div>
          )}
        </div>

        {dlg.open && (
          <div className="dk-dialog" role="dialog" aria-label="Yaya is talking">
            <img className="dk-bob" src={`${IMG}/bust.webp`} alt="Yaya" draggable={false} />
            <div className="dk-dialog-body">
              <p className="dk-speaker">Yaya:</p>
              <button type="button" className="dk-line" onClick={advance} aria-label={lineDone ? "Continue" : "Show the whole line"}>
                {line.slice(0, dlg.chars)}
                {!lineDone && <b className="dk-blink dk-caret" />}
                {lineDone && !lastLine && <span className="dk-next" aria-hidden="true">▼</span>}
              </button>
              {lineDone && lastLine && (
                <div className="dk-choices">
                  <button type="button" onClick={() => { closeDlg(); router.push("/works/"); }}>{c.choices[0]}</button>
                  <button type="button" onClick={() => { only("note"); playSfx("book"); setNoteOpen(true); }}>{c.choices[1]}</button>
                  <button type="button" onClick={() => { closeDlg(); say(c.bye, 2200); }}>{c.choices[2]}</button>
                </div>
              )}
            </div>
            <button type="button" className="dk-x dk-sound" onClick={toggleSound} aria-label={muted ? "Turn Yaya's voice on" : "Mute Yaya's voice"} title={muted ? "Turn Yaya's voice on" : "Mute Yaya's voice"}>
              <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={muted ? "M4 10h4l5-4v16l-5-4H4zM17 11l5 6M22 11l-5 6" : "M4 10h4l5-4v16l-5-4H4zM17 10c1.6 1.8 1.6 6.2 0 8M20 7c3 3.5 3 10.5 0 14"} />
              </svg>
            </button>
            <button type="button" className="dk-x dk-dialog-x" onClick={closeDlg} aria-label="Close the conversation">x</button>
          </div>
        )}
      </section>

      <section className="dk-process">
        <IntroBlock />
        <HowIWork />
        <div className="dk-about">
          <div>
            <h2 className="dk-label">{c.bio.skills}</h2>
            {c.bio.skillList.map((sk) => (
              <div key={sk.k} className="dk-row">
                <p className="dk-meta">{sk.k}</p>
                <p className="dk-skill">{sk.v}</p>
              </div>
            ))}
          </div>
          <div>
            <h2 className="dk-label">{c.bio.exp}</h2>
            {c.bio.expList.map((ex) => (
              <div key={ex.when} className="dk-row dk-exp">
                <h3>
                  {ex.role}, <em>{ex.org}</em>
                </h3>
                <p className="dk-meta">
                  {ex.when} · {ex.where}
                </p>
                {ex.about && <p className="dk-exp-about">{ex.about}</p>}
                {ex.points.length > 0 && (
                  <ul className="dk-exp-points">
                    {ex.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="dk-cta">
          <p className="dk-pill">{c.pill}</p>
          <Link href="/contact/" className="dk-btn">{c.cta} <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <footer className="dk-footer">{c.footer}</footer>

      {laptopOpen && (
        <div className="dk-overlay" onClick={() => setLaptopOpen(false)}>
          <div className="dk-bezel" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Yaya's laptop">
            <div className="dk-desktop">
              <div className="dk-menubar">
                <span>yaya&apos;s laptop 💻</span>
                <button type="button" onClick={() => setLaptopOpen(false)}>{c.closeLid} ×</button>
              </div>
              <p className="dk-desktop-hint">{c.desktopHint}</p>
              <div className="dk-folders">
                {FOLDERS.map((f, i) =>
                  f.href ? (
                    <Link key={f.label} href={f.href} className="dk-folder">
                      <FolderIcon papers={f.papers} />
                      <span>{f.label}</span>
                      <em>{c.tips[i]}</em>
                    </Link>
                  ) : (
                    <button key={f.label} type="button" className="dk-folder" onClick={f.app ? openMusic : unzip}>
                      {f.app ? <CassetteIcon /> : <FolderIcon />}
                      <span>{f.label}</span>
                      <em>{c.tips[i]}</em>
                    </button>
                  )
                )}
              </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {stripOpen && (
        <div className="dk-overlay dk-strip" onClick={() => setStripOpen(false)}>
          <img className="dk-strip-real" src={`${IMG}/strip_real.webp`} alt="Yaya's photobooth strip: holding a lemon at the market, at an event, a graduation day with family, and at Van Gogh Alive Jakarta" />
          <p>
            {c.stripText}
          </p>
        </div>
      )}

      {floaties.map((f) => (
        <span key={f.k} className="dk-floaty" style={{ left: `${f.left}%`, animationDelay: `${f.delay}s`, fontSize: f.size }} aria-hidden="true">
          {f.e}
        </span>
      ))}
    </main>
  );
}
