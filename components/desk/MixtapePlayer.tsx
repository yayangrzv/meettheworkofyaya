"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
import { useLang } from "@/lib/lang-context";

/** Yaya's playlist on YouTube Music. Songs added to it show up here on their own. */
const PLAYLIST = "PLTn74Z3d_Md4";

type Track = { title: string; author: string } | null;

type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  stopVideo(): void;
  nextVideo(): void;
  previousVideo(): void;
  playVideoAt(i: number): void;
  seekTo(s: number, allowAhead: boolean): void;
  setVolume(v: number): void;
  setShuffle(on: boolean): void;
  setLoop(on: boolean): void;
  getPlaylist(): string[] | null;
  getPlaylistIndex(): number;
  getCurrentTime(): number;
  getDuration(): number;
  getVideoData(): { video_id?: string; title?: string; author?: string };
  destroy(): void;
};
type YTNamespace = {
  Player: new (el: HTMLElement, opts: Record<string, unknown>) => YTPlayer;
};
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;
function loadYouTube(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      if (window.YT) resolve(window.YT);
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => {
      apiPromise = null;
      reject(new Error("youtube api"));
    };
    document.head.appendChild(s);
  });
  return apiPromise;
}

const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

const EQ = ["60", "170", "310", "600", "1K", "3K", "6K", "12K", "14K", "16K"];

const COPY = {
  en: {
    minimize: "Minimize the player",
    drag: "Drag to move the player",
    expand: "Open the full player",
    close: "Close the player",
    eqBtn: "Show the equalizer",
    plBtn: "Show the playlist",
    loading: "warming up the tapes…",
    offline: "the player couldn't load. check your connection and try again 🙏",
    playing: "♪ now playing",
    paused: "paused",
    stopped: "press play ▶",
    track: "track",
    eq: "equalizer",
    eqNote: "just for vibes ✨",
    playlist: "playlist",
    songs: "songs",
    skipped: "can't play here, skipping",
    openYT: "open on YouTube Music ↗",
    prev: "Previous song",
    play: "Play",
    pause: "Pause",
    stop: "Stop",
    next: "Next song",
    shuffle: "Shuffle",
    loop: "Repeat playlist",
    seek: "Seek",
    volume: "Volume",
  },
  id: {
    minimize: "Kecilkan pemutar",
    drag: "Geser untuk memindahkan pemutar",
    expand: "Buka pemutar penuh",
    close: "Tutup pemutar",
    eqBtn: "Tampilkan equalizer",
    plBtn: "Tampilkan playlist",
    loading: "lagi nyiapin kasetnya…",
    offline: "pemutarnya gagal dimuat. cek koneksi lalu coba lagi ya 🙏",
    playing: "♪ lagi diputar",
    paused: "dijeda",
    stopped: "tekan play ▶",
    track: "lagu",
    eq: "equalizer",
    eqNote: "biar vibes aja ✨",
    playlist: "playlist",
    songs: "lagu",
    skipped: "nggak bisa diputar di sini, dilewati",
    openYT: "buka di YouTube Music ↗",
    prev: "Lagu sebelumnya",
    play: "Putar",
    pause: "Jeda",
    stop: "Stop",
    next: "Lagu berikutnya",
    shuffle: "Acak",
    loop: "Ulangi playlist",
    seek: "Geser posisi lagu",
    volume: "Volume",
  },
};

/* small hand-drawn-ish transport icons */
const Icon = {
  prev: <path d="M6 5v14M19 5 9 12l10 7z" />,
  play: <path d="M8 5v14l11-7z" />,
  pause: <path d="M8 5v14M16 5v14" />,
  stop: <rect x="6" y="6" width="12" height="12" rx="1.5" />,
  next: <path d="M18 5v14M5 5l10 7-10 7z" />,
  shuffle: <path d="M4 7h3c5 0 5 10 10 10h3M4 17h3c2 0 3-1.5 4-3.5M13 9.5c1-2 2-2.5 4-2.5h3M18 4l3 3-3 3M18 14l3 3-3 3" />,
  loop: <path d="M5 11V9a3 3 0 0 1 3-3h11l-3-3M19 13v2a3 3 0 0 1-3 3H5l3 3" />,
};
const Svg = ({ d }: { d: ReactNode }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

type Props = {
  mode: "open" | "mini";
  onMinimize: () => void;
  onExpand: () => void;
  onClose: () => void;
};

export default function MixtapePlayer({ mode, onMinimize, onExpand, onClose }: Props) {
  const { lang } = useLang();
  const t = COPY[lang === "id" ? "id" : "en"];

  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [ready, setReady] = useState(false);
  const [offline, setOffline] = useState(false);
  const [state, setState] = useState(-1); // YouTube: -1 unstarted, 0 ended, 1 playing, 2 paused, 3 buffering, 5 cued
  const [ids, setIds] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);
  const [nowTitle, setNowTitle] = useState("");
  const [time, setTime] = useState({ t: 0, d: 0 });
  const [tracks, setTracks] = useState<Record<string, Track>>({});
  const [blocked, setBlocked] = useState<string[]>([]);
  const [vol, setVol] = useState(70);
  const [shuffle, setShuffle] = useState(false);
  const [loop, setLoop] = useState(true);
  const [showEq, setShowEq] = useState(false);
  const [showPl, setShowPl] = useState(true);
  const seeking = useRef(false);

  // The docked player can be dragged anywhere; its spot is kept for this visit.
  const winRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(() => {
    try {
      const v = JSON.parse(sessionStorage.getItem("yaya-mixtape-pos") || "null");
      return v && Number.isFinite(v.x) && Number.isFinite(v.y) ? v : null;
    } catch {
      return null;
    }
  });
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const clampPos = (x: number, y: number) => {
    const el = winRef.current;
    const w = el?.offsetWidth ?? 220;
    const h = el?.offsetHeight ?? 300;
    return {
      x: Math.min(Math.max(8, x), window.innerWidth - w - 8),
      y: Math.min(Math.max(8, y), window.innerHeight - h - 8),
    };
  };
  const onGripDown = (e: ReactPointerEvent) => {
    const r = winRef.current?.getBoundingClientRect();
    if (!r) return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { dx: e.clientX - r.left, dy: e.clientY - r.top };
  };
  const onGripMove = (e: ReactPointerEvent) => {
    if (!drag.current) return;
    setPos(clampPos(e.clientX - drag.current.dx, e.clientY - drag.current.dy));
  };
  const onGripUp = () => {
    if (!drag.current) return;
    drag.current = null;
    setPos((v) => {
      try {
        sessionStorage.setItem("yaya-mixtape-pos", JSON.stringify(v));
      } catch {
        /* private mode */
      }
      return v;
    });
  };
  // Keep a saved spot on screen after the window shrinks (e.g. a phone rotating).
  useEffect(() => {
    if (mode !== "mini" || !pos) return;
    const fit = () => setPos((v) => (v ? clampPos(v.x, v.y) : v));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const sync = useCallback(() => {
    const p = playerRef.current;
    if (!p) return;
    const list = p.getPlaylist();
    if (list?.length) setIds((old) => (old.join() === list.join() ? old : list));
    const i = p.getPlaylistIndex();
    if (i >= 0) setIdx(i);
    const vd = p.getVideoData();
    if (vd?.title) setNowTitle(vd.title);
  }, []);

  // Build the YouTube player once; tear it down when the window closes.
  useEffect(() => {
    let gone = false;
    loadYouTube()
      .then((YT) => {
        if (gone || !hostRef.current) return;
        const el = document.createElement("div");
        hostRef.current.appendChild(el);
        playerRef.current = new YT.Player(el, {
          host: "https://www.youtube-nocookie.com",
          width: "100%",
          height: "100%",
          playerVars: {
            listType: "playlist",
            list: PLAYLIST,
            playsinline: 1,
            rel: 0,
            controls: 0,
            disablekb: 1,
            iv_load_policy: 3,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              const p = playerRef.current;
              if (!p) return;
              p.setVolume(70);
              p.setLoop(true);
              setReady(true);
              sync();
            },
            onStateChange: (e: { data: number }) => {
              setState(e.data);
              sync();
            },
            onError: (e: { data: number }) => {
              // 100: removed, 101/150: owner blocked embedding. Mark it and move on.
              const p = playerRef.current;
              if (!p) return;
              const id = p.getVideoData()?.video_id;
              if (id) setBlocked((b) => (b.includes(id) ? b : [...b, id]));
              if ([100, 101, 150].includes(e.data)) window.setTimeout(() => p.nextVideo(), 700);
            },
          },
        });
      })
      .catch(() => !gone && setOffline(true));
    return () => {
      gone = true;
      try {
        playerRef.current?.destroy();
      } catch {
        /* already gone */
      }
      playerRef.current = null;
    };
  }, [sync]);

  // Clock + progress.
  useEffect(() => {
    if (!ready) return;
    const id = window.setInterval(() => {
      const p = playerRef.current;
      if (!p || seeking.current) return;
      setTime({ t: p.getCurrentTime() || 0, d: p.getDuration() || 0 });
    }, 400);
    return () => window.clearInterval(id);
  }, [ready]);

  // Song titles for the playlist panel (the Worker reads YouTube's public oEmbed).
  useEffect(() => {
    const missing = ids.filter((id) => !(id in tracks));
    if (!missing.length) return;
    let gone = false;
    fetch(`/api/tracks?ids=${missing.slice(0, 50).join(",")}`)
      .then((r) => (r.ok ? r.json() : { tracks: {} }))
      .then((out: { tracks?: Record<string, Track> }) => {
        if (gone) return;
        setTracks((old) => {
          const next = { ...old };
          for (const id of missing) next[id] = out.tracks?.[id] ?? null;
          return next;
        });
      })
      .catch(() => {});
    return () => {
      gone = true;
    };
  }, [ids, tracks]);

  const p = () => playerRef.current;
  const playing = state === 1 || state === 3;
  const curId = ids[idx];
  const titleOf = (id: string, i: number) => {
    const tr = tracks[id];
    if (tr) return tr.author ? `${tr.author} - ${tr.title}` : tr.title;
    if (i === idx && nowTitle) return nowTitle;
    return `${t.track} ${i + 1}`;
  };
  const marquee = curId ? `${idx + 1}. ${titleOf(curId, idx)}` : t.loading;
  const status = offline ? t.offline : !ready ? t.loading : playing ? t.playing : state === 2 ? t.paused : t.stopped;

  const onPrev = () => {
    const pl = p();
    if (!pl) return;
    if (time.t > 4) pl.seekTo(0, true);
    else pl.previousVideo();
  };
  const toggleShuffle = () => {
    const v = !shuffle;
    setShuffle(v);
    p()?.setShuffle(v);
    window.setTimeout(sync, 300);
  };
  const toggleLoop = () => {
    const v = !loop;
    setLoop(v);
    p()?.setLoop(v);
  };

  return (
    <div
      ref={winRef}
      className={`mx-win mx-${mode}`}
      role="region"
      aria-label="Mixtape player"
      style={mode === "mini" && pos ? { left: pos.x, top: pos.y, right: "auto", bottom: "auto" } : undefined}
    >
      {/* main panel */}
      <div className="mx-bar mx-top">
        <span className="mx-grip" aria-hidden="true" />
        <span>mixtape.exe ⚡</span>
        {mode === "open" && (
          <>
            <button type="button" className={`mx-chip${showEq ? " is-on" : ""}`} onClick={() => setShowEq((v) => !v)} aria-pressed={showEq} aria-label={t.eqBtn}>EQ</button>
            <button type="button" className={`mx-chip${showPl ? " is-on" : ""}`} onClick={() => setShowPl((v) => !v)} aria-pressed={showPl} aria-label={t.plBtn}>PL</button>
          </>
        )}
        {mode === "open" ? (
          <button type="button" className="mx-wbtn" onClick={onMinimize} aria-label={t.minimize} title={t.minimize}>
            <Svg d={<path d="M6 17h12" />} />
          </button>
        ) : (
          <button type="button" className="mx-wbtn" onClick={onExpand} aria-label={t.expand} title={t.expand}>
            <Svg d={<rect x="5" y="5" width="14" height="14" rx="2" />} />
          </button>
        )}
        <button type="button" className="mx-wbtn" onClick={onClose} aria-label={t.close} title={t.close}>
          <Svg d={<path d="M6 6l12 12M18 6 6 18" />} />
        </button>
      </div>

      <div className="mx-main">
        <div className="mx-screen" ref={hostRef}>
          {!ready && <span className="mx-screen-note">{offline ? "×" : "◌"}</span>}
        </div>

        <div className="mx-side">
          <div className="mx-lcd" aria-live="polite">
            <div className="mx-lcd-top">
              <span className={`mx-dot${playing ? " is-on" : ""}`} aria-hidden="true" />
              <span className="mx-time">{fmt(time.t)}</span>
              <span className="mx-tag">{ids.length ? `${idx + 1}/${ids.length}` : "--/--"}</span>
            </div>
            <div className="mx-marquee" title={marquee}>
              <span className={playing ? "is-on" : ""}>
                {marquee}
                <i aria-hidden="true">  ✦  {marquee}  ✦  </i>
              </span>
            </div>
            <div className="mx-lcd-foot">
              <span>{status}</span>
              <span>{fmt(time.d)}</span>
            </div>
          </div>

          <label className="mx-range">
            <span className="sr-only">{t.seek}</span>
            <input
              type="range"
              min={0}
              max={Math.max(1, Math.floor(time.d))}
              step={1}
              value={Math.min(Math.floor(time.t), Math.max(1, Math.floor(time.d)))}
              disabled={!ready}
              onPointerDown={() => (seeking.current = true)}
              onChange={(e) => {
                const v = Number(e.target.value);
                setTime((x) => ({ ...x, t: v }));
                p()?.seekTo(v, true);
              }}
              onPointerUp={() => (seeking.current = false)}
              onBlur={() => (seeking.current = false)}
            />
          </label>

          <label className="mx-range mx-vol">
            <span aria-hidden="true">vol</span>
            <span className="sr-only">{t.volume}</span>
            <input
              type="range"
              min={0}
              max={100}
              value={vol}
              disabled={!ready}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVol(v);
                p()?.setVolume(v);
              }}
            />
          </label>
        </div>
      </div>

      <div className="mx-transport">
        <span
          className="mx-drag"
          onPointerDown={onGripDown}
          onPointerMove={onGripMove}
          onPointerUp={onGripUp}
          onPointerCancel={onGripUp}
          title={t.drag}
          aria-hidden="true"
        />
        <button type="button" className="mx-btn" onClick={onPrev} disabled={!ready} aria-label={t.prev}><Svg d={Icon.prev} /></button>
        <button type="button" className="mx-btn mx-play" onClick={() => (playing ? p()?.pauseVideo() : p()?.playVideo())} disabled={!ready} aria-label={playing ? t.pause : t.play}>
          <Svg d={playing ? Icon.pause : Icon.play} />
        </button>
        <button type="button" className="mx-btn mx-stop" onClick={() => p()?.stopVideo()} disabled={!ready} aria-label={t.stop}><Svg d={Icon.stop} /></button>
        <button type="button" className="mx-btn" onClick={() => p()?.nextVideo()} disabled={!ready} aria-label={t.next}><Svg d={Icon.next} /></button>
        <span className="mx-gap" aria-hidden="true" />
        <button type="button" className={`mx-btn mx-tog${shuffle ? " is-on" : ""}`} onClick={toggleShuffle} disabled={!ready} aria-label={t.shuffle} aria-pressed={shuffle}><Svg d={Icon.shuffle} /></button>
        <button type="button" className={`mx-btn mx-tog${loop ? " is-on" : ""}`} onClick={toggleLoop} disabled={!ready} aria-label={t.loop} aria-pressed={loop}><Svg d={Icon.loop} /></button>
        {mode === "mini" && (
          <>
            <button type="button" className="mx-btn mx-small" onClick={onExpand} aria-label={t.expand} title={t.expand}>
              <Svg d={<rect x="5" y="5" width="14" height="14" rx="2" />} />
            </button>
            <button type="button" className="mx-btn mx-small" onClick={onClose} aria-label={t.close} title={t.close}>
              <Svg d={<path d="M6 6l12 12M18 6 6 18" />} />
            </button>
          </>
        )}
      </div>

      {/* equalizer (decorative) */}
      <div className="mx-panel" hidden={mode === "mini" || !showEq}>
      <div className="mx-bar mx-sub">
        <span className="mx-grip" aria-hidden="true" />
        <span>{t.eq}</span>
        <em>{t.eqNote}</em>
      </div>
      <div className={`mx-eq${playing ? " is-on" : ""}`} aria-hidden="true">
        <span className={`mx-on${playing ? " is-on" : ""}`}>on</span>
        <div className="mx-bands">
          {EQ.map((f, i) => (
            <div key={f} className="mx-band" style={{ "--i": i } as CSSProperties}>
              <span className="mx-rail"><b /></span>
              <small>{f}</small>
            </div>
          ))}
        </div>
      </div>

      </div>

      {/* playlist */}
      <div className="mx-panel" hidden={mode === "mini" || !showPl}>
      <div className="mx-bar mx-sub">
        <span className="mx-grip" aria-hidden="true" />
        <span>{t.playlist}</span>
        <em>{ids.length ? `${ids.length} ${t.songs}` : ""}</em>
      </div>
      <ol className="mx-list">
        {ids.map((id, i) => {
          const off = blocked.includes(id);
          return (
            <li key={`${id}-${i}`}>
              <button
                type="button"
                className={`${i === idx ? "is-cur" : ""}${off ? " is-off" : ""}`}
                aria-current={i === idx ? "true" : undefined}
                onClick={() => p()?.playVideoAt(i)}
                disabled={!ready}
                title={off ? t.skipped : undefined}
              >
                <span className="mx-n">{i + 1}.</span>
                <span className="mx-t">{titleOf(id, i)}</span>
                <span className="mx-s" aria-hidden="true">{off ? "×" : i === idx && playing ? "♪" : ""}</span>
              </button>
            </li>
          );
        })}
        {!ids.length && <li className="mx-empty">{offline ? t.offline : t.loading}</li>}
      </ol>
      <a className="mx-yt" href={`https://music.youtube.com/playlist?list=${PLAYLIST}`} target="_blank" rel="noopener noreferrer">
        {t.openYT}
      </a>
      </div>
    </div>
  );
}
