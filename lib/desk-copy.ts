import type { Lang } from "./types";

/** Copy for the desk homepage, in both languages. */
export type DeskCopy = {
  title: string;
  works: string;
  langLabel: string;
  procHead: string;
  paragraph: [string, boolean][];
  pill: string;
  cta: string;
  footer: string;
  noteTitle: string;
  notePh: string;
  from: string;
  fromPh: string;
  stick: string;
  stripText: string;
  stripMeta: string;
  closeLid: string;
  desktopHint: string;
  hintLaptop: string;
  hintNote: string;
  lampOn: string;
  lampOff: string;
  tips: string[];
  choices: string[];
  bye: string;
  lampSayOn: string;
  lampSayOff: string;
  coffee: string[];
  plant: string;
  peek: string;
  noteThanks: string[];
  writeFirst: string;
  langSay: string;
  dialogue: string[];
};

export const deskCopy: Record<Lang, DeskCopy> = {
  en: {
    title: "Meet the work of Yaya",
    works: "selected works",
    langLabel: "Ganti ke Bahasa Indonesia",
    procHead: "A glimpse into my design process:",
    paragraph: [
      ["I design by ", false],
      ["understanding the problem, exploring openly, and refining details with intention.", true],
      [" I tinker visuals, build layouts with rhythm, and add a touch of personality so ", false],
      ["the work feels human.", true],
      [" My process is a blend of curiosity, structure, and collaboration.", false],
    ],
    pill: "*I'm available for collaborations",
    cta: "GO TO PROPOSAL",
    footer: "© 2025 yayang rahmadina ・ crafted with 🖤 by my weird 🧠",
    noteTitle: "a little note for Yaya",
    notePh: "semangat, Yaya!",
    from: "from",
    fromPh: "a coworker",
    stick: "stick it →",
    stripText: "I collect photobooth strips like other people collect receipts 📸",
    stripMeta: "[when and where this one was taken]",
    closeLid: "close lid",
    desktopHint: "welcome to my desktop, pick a folder 👇",
    hintLaptop: "open my laptop?",
    hintNote: "leave me a note?",
    lampOn: "turn me off?",
    lampOff: "turn me on?",
    tips: ["open me!", "hi, it me", "say hello", "side quests 🧪", "my words", "unzip at your own risk"],
    choices: ["show me your work 💻", "leave you a note ✎", "see ya! 👋"],
    bye: "bye bye, come back soon 👋",
    lampSayOn: "ahh, cozy again ✨",
    lampSayOff: "lights off… late-night mode 🌙",
    coffee: ["*sluuurp* ah, iced latte hits different", "hey, that is MY coffee 😤", "okay one sip, you deserve it"],
    plant: "thanks for watering my pothos 🌱",
    peek: "is it just me, or is it awkward when people watch me work 😅",
    noteThanks: ["keeping this forever 🥹", "okay this made my day"],
    writeFirst: "write something first 👀",
    langSay: "switched to English 🇬🇧",
    dialogue: [
      "Thank you for being here! Most days, you'll find me tinkering with visuals and bringing intention into every digital experience I create. I love crafting visuals that feel human and thoughtfully made.",
      "I'm a UI/UX designer from Sidoarjo, East Java. I usually handle things end to end: the visuals, the UX, and the docs nobody else wants to write.",
      "Everything on this desk is clickable, by the way. So, what would you like to do?",
    ],
  },
  id: {
    title: "Intip karya-karya Yaya",
    works: "karya pilihan",
    langLabel: "Switch to English",
    procHead: "Sekilas tentang proses desainku:",
    paragraph: [
      ["Aku mendesain dengan ", false],
      ["memahami masalahnya, bereksplorasi dengan terbuka, dan menyempurnakan detail dengan sengaja.", true],
      [" Aku ngulik visual, menyusun layout yang berirama, dan menambahkan sedikit kepribadian supaya ", false],
      ["karyanya terasa manusiawi.", true],
      [" Prosesku adalah perpaduan rasa penasaran, struktur, dan kolaborasi.", false],
    ],
    pill: "*Aku terbuka untuk kolaborasi",
    cta: "LIHAT PROPOSAL",
    footer: "© 2025 yayang rahmadina ・ dibuat dengan 🖤 oleh otakku yang aneh 🧠",
    noteTitle: "catatan kecil buat Yaya",
    notePh: "semangat, Yaya!",
    from: "dari",
    fromPh: "rekan kerja",
    stick: "tempel →",
    stripText: "Aku ngoleksi strip photobooth kayak orang lain ngoleksi struk belanja 📸",
    stripMeta: "[kapan dan di mana ini diambil]",
    closeLid: "tutup laptop",
    desktopHint: "selamat datang di desktopku, pilih foldernya 👇",
    hintLaptop: "buka laptopku?",
    hintNote: "tinggalin catatan?",
    lampOn: "matiin aku?",
    lampOff: "nyalain aku?",
    tips: ["buka aku!", "hai, ini aku", "sapa aku", "eksperimen kecil 🧪", "tulisanku", "unzip kalau berani"],
    choices: ["lihat karyamu 💻", "tinggalin catatan ✎", "dadah! 👋"],
    bye: "dadah, mampir lagi ya 👋",
    lampSayOn: "ahh, hangat lagi ✨",
    lampSayOff: "lampu mati… mode lembur 🌙",
    coffee: ["*sluuurp* es kopi susu emang beda", "eh, itu kopiku 😤", "oke satu sedot aja, kamu pantas dapet"],
    plant: "makasih udah nyiram pothos-ku 🌱",
    peek: "aku doang atau emang canggung ya kalau diliatin pas kerja 😅",
    noteThanks: ["bakal kusimpan selamanya 🥹", "duh, ini bikin hariku"],
    writeFirst: "tulis sesuatu dulu 👀",
    langSay: "oke, pakai Bahasa Indonesia ya 🇮🇩",
    dialogue: [
      "Makasih udah mampir! Hari-hariku biasanya diisi ngulik visual dan memastikan tiap pengalaman digital yang kubuat punya maksud. Aku suka bikin visual yang terasa manusiawi dan dibuat dengan penuh pertimbangan.",
      "Aku UI/UX designer dari Sidoarjo, Jawa Timur. Biasanya aku pegang semuanya dari awal sampai akhir: visual, UX, sampai dokumentasi yang jarang ada yang mau nulis.",
      "Oh iya, semua yang ada di meja ini bisa diklik. Jadi, mau ngapain nih?",
    ],
  },
};
