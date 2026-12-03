"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/lang-context";
import { deskCopy } from "@/lib/desk-copy";

type PMSApi = { jump: (k: string) => void; theme: (t: "dark" | "light") => void; restart: () => void };
declare global {
  interface Window {
    PMS?: PMSApi;
    PMS_ICONS?: unknown;
  }
}

const BASE = "/case/payload";

const COPY = {
  en: {
    back: "← back to selected works",
    title: "Payload Monitoring System",
    lede:
      "A working prototype of the in-cab app for vehicle-mounted payload monitoring, built for a 1280×800 rugged tablet. Type on the keypad, drag the swipe buttons, and switch themes in Settings, just like on the device.",
    meta: ["Yayang Rahmadina, UI/UX Designer", "Client: Lacak.io", "2025"],
    dark: "Dark UI",
    light: "Light UI",
    restart: "Restart",
    hint: "On a computer you can also use your keyboard: numbers on keypads, Enter to confirm, Esc to close dialogs.",
    flows: "flows to explore",
    chapters: [
      ["setup", "Device setup", "Connect to the server. Press Hubungkan with an empty API key to see the failure state, or use the paste icon."],
      ["login", "Operator login", "Use ID 98989898. Any other ID shows the not-found state."],
      ["main", "Main screen", "Live clock and trip timer. After a few seconds the status turns to Return and the weighbridge button starts pulsing."],
      ["calib", "Load calibration", "Drag the swipe button through four steps, change the data source, edit the threshold, then enter the tonnage."],
      ["jt", "Weighbridge load", "Enter the tonnage from the weighbridge and watch it land on the main screen."],
      ["pause", "Work pause", "Pick a reason, watch the running timer, swipe to get back to work."],
      ["settings", "Device settings", "Toggles, numeric and text edits, and list pickers. Change Tema to switch the whole UI."],
      ["reports", "Local reports", "The SD card error comes first, then folders you can open and delete."],
    ],
    facts: [
      ["What it is", "A touchscreen dashboard mounted in the vehicle, showing payload from load sensors next to weighbridge figures, cycle counts, and trip totals."],
      ["My role", "UI/UX design end to end: flows, states, components, a Dark and Light theme built on variables, and the visual system."],
      ["Every state designed", "Loading, success, failure, empty and destructive confirmations are part of each flow, so the prototype behaves like the real device."],
      ["Language", "The interface copy is in Bahasa Indonesia, as used by operators on site. Data shown is sample data."],
    ],
    built: "Built in HTML, CSS and JavaScript from the original Figma design: colours, type, icons and spacing come straight from the file.",
  },
  id: {
    back: "← balik ke karya pilihan",
    title: "Payload Monitoring System",
    lede:
      "Prototype yang bisa dicoba dari aplikasi di kabin kendaraan untuk memantau muatan, dibuat untuk tablet rugged 1280×800. Ketik di keypad, geser tombol swipe, dan ganti tema di Pengaturan, persis seperti di perangkat aslinya.",
    meta: ["Yayang Rahmadina, UI/UX Designer", "Klien: Lacak.io", "2025"],
    dark: "UI Gelap",
    light: "UI Terang",
    restart: "Ulangi",
    hint: "Di komputer kamu juga bisa pakai keyboard: angka untuk keypad, Enter untuk konfirmasi, Esc untuk menutup dialog.",
    flows: "alur yang bisa dicoba",
    chapters: [
      ["setup", "Setup perangkat", "Sambungkan ke server. Tekan Hubungkan dengan API key kosong untuk melihat kondisi gagal, atau pakai ikon tempel."],
      ["login", "Login operator", "Pakai ID 98989898. ID lain akan menampilkan kondisi tidak ditemukan."],
      ["main", "Layar utama", "Jam dan timer perjalanan berjalan. Setelah beberapa detik status berubah jadi Return dan tombol jembatan timbang mulai berdenyut."],
      ["calib", "Kalibrasi muatan", "Geser tombol swipe melewati empat langkah, ganti sumber data, ubah threshold, lalu isi tonase."],
      ["jt", "Muatan jembatan timbang", "Isi tonase dari jembatan timbang dan lihat angkanya muncul di layar utama."],
      ["pause", "Jeda kerja", "Pilih alasan, lihat timer berjalan, lalu geser untuk kembali bekerja."],
      ["settings", "Pengaturan perangkat", "Toggle, edit angka dan teks, serta pilihan daftar. Ganti Tema untuk mengubah seluruh UI."],
      ["reports", "Laporan lokal", "Error kartu SD muncul dulu, lalu folder yang bisa dibuka dan dihapus."],
    ],
    facts: [
      ["Apa ini", "Dashboard layar sentuh yang terpasang di kendaraan, menampilkan muatan dari sensor beban berdampingan dengan angka jembatan timbang, jumlah siklus, dan total perjalanan."],
      ["Peranku", "Desain UI/UX dari awal sampai akhir: alur, state, komponen, tema Gelap dan Terang berbasis variabel, serta sistem visualnya."],
      ["Semua state didesain", "Loading, berhasil, gagal, kosong, dan konfirmasi tindakan berisiko ada di setiap alur, jadi prototype-nya berperilaku seperti perangkat asli."],
      ["Bahasa", "Teks antarmuka memakai Bahasa Indonesia, seperti yang dipakai operator di lapangan. Data yang tampil adalah data contoh."],
    ],
    built: "Dibangun dengan HTML, CSS, dan JavaScript dari desain Figma aslinya: warna, tipografi, ikon, dan spacing diambil langsung dari file.",
  },
};

const SCREEN_TO_CHAPTER: Record<string, number> = {
  splash: 0, connect: 0, login: 1, main: 2, calib: 3, calibInput: 3, threshold: 3, jt: 4,
  pause: 5, pauseOn: 5, settings: 6, editNum: 6, editText: 6, editList: 6, reports: 7, folder: 7,
};

function loadScript(src: string, fresh = false) {
  return new Promise<void>((resolve, reject) => {
    if (!fresh && document.querySelector(`script[data-pms="${src}"]`)) return resolve();
    const s = document.createElement("script");
    s.src = fresh ? `${src}?t=${Date.now()}` : src;
    s.dataset.pms = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(src));
    document.body.appendChild(s);
  });
}

export default function PayloadCase() {
  const { lang } = useLang();
  const c = COPY[lang];
  const screenRef = useRef<HTMLDivElement>(null);
  const pmsRef = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(0);
  const [uiTheme, setUiTheme] = useState<"dark" | "light">("dark");

  // Boot the device prototype (its own script renders into #pms) and keep it scaled to the screen.
  useEffect(() => {
    let alive = true;
    const onScreen = (e: Event) => {
      const i = SCREEN_TO_CHAPTER[(e as CustomEvent<string>).detail];
      if (i !== undefined) setChapter(i);
    };
    const onTheme = (e: Event) => setUiTheme((e as CustomEvent<"dark" | "light">).detail);
    document.addEventListener("pms:screen", onScreen);
    document.addEventListener("pms:theme", onTheme);

    loadScript(`${BASE}/icons.js`)
      .then(() => (alive ? loadScript(`${BASE}/app.js`, true) : undefined))
      .catch(() => {});

    const screen = screenRef.current;
    const pms = pmsRef.current;
    const fit = () => {
      if (screen && pms) pms.style.transform = `scale(${screen.clientWidth / 1280})`;
    };
    fit();
    const ro = typeof ResizeObserver !== "undefined" && screen ? new ResizeObserver(fit) : null;
    if (ro && screen) ro.observe(screen);

    return () => {
      alive = false;
      ro?.disconnect();
      document.removeEventListener("pms:screen", onScreen);
      document.removeEventListener("pms:theme", onTheme);
    };
  }, []);

  const setTheme = (t: "dark" | "light") => {
    window.PMS?.theme(t);
    setUiTheme(t);
  };

  return (
    <main className="dk-page">
      {/* The device UI keeps its own typeface and stylesheet, scoped to .pms */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" precedence="default" />
      <link rel="stylesheet" href={`${BASE}/app.css`} precedence="default" />

      <section className="wk-box pm-box">
        <Link href="/works/" className="wk-back">
          {c.back}
        </Link>
        <h1 className="pm-title">{c.title}</h1>
        <p className="wk-intro pm-lede">{c.lede}</p>
        <div className="pm-meta">
          {c.meta.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>

        <div className="pm-stage">
          <section aria-label="Prototype">
            <div className="pm-device">
              <div className="pm-screen" ref={screenRef}>
                <div className="pms" id="pms" data-theme="dark" ref={pmsRef} />
              </div>
            </div>
            <div className="pm-controls">
              <div className="pm-seg" role="group" aria-label="Interface theme">
                <button type="button" aria-pressed={uiTheme === "dark"} onClick={() => setTheme("dark")}>{c.dark}</button>
                <button type="button" aria-pressed={uiTheme === "light"} onClick={() => setTheme("light")}>{c.light}</button>
              </div>
              <button type="button" className="pm-btn" onClick={() => window.PMS?.restart()}>{c.restart}</button>
              <p className="pm-hint">{c.hint}</p>
            </div>
          </section>

          <aside>
            <h2 className="dk-label">{c.flows}</h2>
            <ol className="pm-chap">
              {c.chapters.map(([k, title, desc], i) => (
                <li key={k}>
                  <button type="button" aria-current={chapter === i} onClick={() => window.PMS?.jump(k)}>
                    <i>{i + 1}</i>
                    <b>{title}</b>
                    <small>{desc}</small>
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <div className="pm-facts">
          {c.facts.map(([h, p]) => (
            <div key={h} className="dk-row">
              <p className="dk-meta">{h}</p>
              <p className="pm-fact">{p}</p>
            </div>
          ))}
        </div>
        <p className="pm-built">{c.built}</p>
      </section>
      <footer className="dk-footer">{deskCopy[lang].footer}</footer>
    </main>
  );
}
