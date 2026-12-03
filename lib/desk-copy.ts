import type { Lang } from "./types";

/** Copy for the desk homepage, in both languages. */
export type DeskCopy = {
  title: string;
  works: string;
  about: string;
  langLabel: string;
  bio: {
    steps: string;
    exp: string;
    skills: string;
    stepList: { n: string; title: string; body: string }[];
    expList: { role: string; org: string; when: string; where: string; about: string; points: string[] }[];
    skillList: { k: string; v: string }[];
  };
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
  tabWrite: string;
  tabBoard: string;
  boardEmpty: string;
  boardLoading: string;
  boardError: string;
  boardMeta: string;
  sending: string;
  noteTooFast: string;
  noteRejected: string;
  noteFailed: string;
  langSay: string;
  dialogue: string[];
};

export const deskCopy: Record<Lang, DeskCopy> = {
  en: {
    title: "Meet the work of Yaya",
    works: "Selected Works",
    about: "About Me",
    langLabel: "Ganti ke Bahasa Indonesia",
    paragraph: [
      ["Hi, I'm Yaya, a UI/UX designer with ", false],
      ["4+ years of experience", true],
      [" designing digital products, dashboards, and operational systems, including ", false],
      ["government-facing services and transportation platforms.", true],
      [" I turn stakeholder requirements and product needs into ", false],
      ["structured interfaces and clear documentation", true],
      [" for cross-functional teams. Beyond that, I play with visual design, branding, and independent creative work, and lately ", false],
      ["content and editorial strategy", true],
      [" too.", false],
    ],
    bio: {
      "steps": "how I work",
      "exp": "experience",
      "skills": "skills & tools",
      "stepList": [
        {
          "n": "01",
          "title": "Understand",
          "body": "I start by understanding the project, its goals, and the people involved. Getting the context right helps me make better design decisions."
        },
        {
          "n": "02",
          "title": "Explore",
          "body": "I explore different visual directions, experiment with layouts, and find an approach that feels right for the project."
        },
        {
          "n": "03",
          "title": "Refine",
          "body": "I pay attention to visual hierarchy, spacing, and small details, making adjustments to create a more cohesive experience."
        },
        {
          "n": "04",
          "title": "Deliver",
          "body": "I bring everything together, organize the design files, and prepare the necessary components and notes for handoff."
        }
      ],
      "expList": [
        {
          "role": "Creative Designer",
          "org": "Independent / Freelance",
          "when": "Sep 2021 - now",
          "where": "Remote",
          "about": "My own design practice, working with clients across industries.",
          "points": [
            "Designed digital products, brand identities, and institutional collateral, translating requirements into practical visual and interface solutions.",
            "Since April 2026, expanded into content and editorial strategy, reading audience sentiment and community context to shape storytelling angles.",
            "Turned complex information into concise, accessible narratives, adapting structure, pacing, and tone for digital content."
          ]
        },
        {
          "role": "UI/UX Designer",
          "org": "PT. Virtue Digital Indonesia",
          "when": "Nov 2022 - Oct 2026",
          "where": "Jakarta",
          "about": "Sole designer for government-facing digital services and transportation platforms.",
          "points": [
            "Turned complex verification and compliance processes into clear, usable flows for public and institutional users.",
            "Designed and optimized dashboards and mobile modules for transportation management, with seamless web-mobile integration and real-time monitoring.",
            "Developed brand identity systems for internal product lines: logos, color palettes, typography, and visual guidelines.",
            "Built reusable UI libraries and design documentation for consistent implementation and developer handoff."
          ]
        },
        {
          "role": "UI/UX Designer",
          "org": "PT. Media Baru Internasional",
          "when": "Jul 2021 - Oct 2022",
          "where": "Jakarta",
          "about": "",
          "points": [
            "Established the design function as lead designer, shaping design workflows and supporting the product development process.",
            "Improved digital product interfaces through accessible design practices, usability considerations, and visual refinement.",
            "Developed design documentation to support collaboration between design and development teams."
          ]
        },
        {
          "role": "UI/UX Designer",
          "org": "Apple Developer Academy, UC",
          "when": "Feb 2021 - Dec 2021",
          "where": "Surabaya",
          "about": "",
          "points": [
            "Designed, prototyped, and delivered 6 mobile apps end-to-end with cross-functional teams, from research through testing.",
            "Selected for 2 curated development teams, applying Agile and Scrum to strengthen design and development collaboration.",
            "Led usability testing with 10+ real users to validate design decisions and uncover improvements.",
            "Leader of the Employability SIG."
          ]
        },
        {
          "role": "Bachelor of Applied Computer",
          "org": "Politeknik Elektronika Negeri Surabaya (PENS)",
          "when": "2016 - 2020",
          "where": "Surabaya",
          "about": "D4 Game Technology.",
          "points": []
        }
      ],
      "skillList": [
        {
          "k": "Design & UX",
          "v": "UI Design · Interaction Design · UX Research · Prototyping · UI Libraries · Usability Testing"
        },
        {
          "k": "Visual & Brand",
          "v": "Visual Design · Brand Identity · Graphic Design · Editorial Design"
        },
        {
          "k": "Tools & Technology",
          "v": "Figma · Web Development Fundamentals · AI Assisted Prototyping & Deployment · Canva"
        }
      ]
    },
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
    tabWrite: "write",
    tabBoard: "see notes",
    boardEmpty: "no notes yet. be the first one!",
    boardLoading: "fetching the notes…",
    boardError: "the board can't be reached right now. try again later?",
    boardMeta: "the 20 latest notes from visitors",
    sending: "sticking…",
    noteTooFast: "whoa, that's a lot of notes. take a little break first 😄",
    noteRejected: "hmm, let's keep it kind and link-free, okay?",
    noteFailed: "oops, the note didn't stick. try again?",
    langSay: "switched to English 🇬🇧",
    dialogue: [
      "Thank you for being here! Most days, you'll find me tinkering with visuals and bringing intention into every digital experience I create. I love crafting visuals that feel human and thoughtfully made.",
      "I'm a UI/UX designer from Sidoarjo, East Java. I usually handle things end to end: the visuals, the UX, and the docs nobody else wants to write.",
      "Everything on this desk is clickable, by the way. So, what would you like to do?",
    ],
  },
  id: {
    title: "Intip karya-karya Yaya",
    works: "Karya Pilihan",
    about: "Tentang Aku",
    langLabel: "Switch to English",
    paragraph: [
      ["Halo, aku Yaya, UI/UX designer dengan ", false],
      ["4+ tahun pengalaman", true],
      [" mendesain produk digital, dashboard, dan sistem operasional, termasuk ", false],
      ["layanan pemerintah dan platform transportasi.", true],
      [" Aku terbiasa mengubah kebutuhan stakeholder dan produk jadi ", false],
      ["desain antarmuka yang terstruktur dan dokumentasi yang rapi", true],
      [" untuk tim lintas fungsi. Di luar itu, aku juga main di visual design, branding, dan karya kreatif independen, belakangan ini juga ", false],
      ["strategi konten dan editorial.", true],
    ],
    bio: {
      "steps": "cara aku bekerja",
      "exp": "pengalaman",
      "skills": "keahlian & tools",
      "stepList": [
        {
          "n": "01",
          "title": "Pahami",
          "body": "Aku mulai dengan memahami project, tujuannya, dan orang-orang yang terlibat. Konteks yang tepat membantuku mengambil keputusan desain yang lebih baik."
        },
        {
          "n": "02",
          "title": "Eksplorasi",
          "body": "Aku menjelajahi berbagai arah visual, bereksperimen dengan layout, dan menemukan pendekatan yang terasa pas untuk project-nya."
        },
        {
          "n": "03",
          "title": "Rapikan",
          "body": "Aku memperhatikan hierarki visual, spacing, dan detail kecil, lalu menyesuaikannya supaya pengalamannya terasa lebih utuh."
        },
        {
          "n": "04",
          "title": "Serahkan",
          "body": "Aku menyatukan semuanya, merapikan file desain, dan menyiapkan komponen serta catatan yang dibutuhkan untuk handoff."
        }
      ],
      "expList": [
        {
          "role": "Creative Designer",
          "org": "Independen / Freelance",
          "when": "Sep 2021 - sekarang",
          "where": "Remote",
          "about": "Praktik desainku sendiri, bekerja dengan klien dari berbagai industri.",
          "points": [
            "Mendesain produk digital, identitas brand, dan materi institusi, menerjemahkan kebutuhan jadi solusi visual dan antarmuka yang praktis.",
            "Sejak April 2026 merambah strategi konten dan editorial, membaca sentimen audiens dan konteks komunitas untuk membentuk sudut cerita.",
            "Mengubah informasi kompleks jadi narasi yang ringkas dan mudah dipahami, menyesuaikan struktur, tempo, dan nada untuk konten digital."
          ]
        },
        {
          "role": "UI/UX Designer",
          "org": "PT. Virtue Digital Indonesia",
          "when": "Nov 2022 - Okt 2026",
          "where": "Jakarta",
          "about": "Satu-satunya desainer untuk layanan digital pemerintah dan platform transportasi.",
          "points": [
            "Mengubah proses verifikasi dan kepatuhan yang rumit jadi alur yang jelas dan mudah dipakai oleh pengguna publik dan institusi.",
            "Mendesain dan mengoptimalkan dashboard serta modul mobile untuk manajemen transportasi, dengan integrasi web-mobile dan monitoring real-time.",
            "Mengembangkan sistem identitas brand untuk lini produk internal: logo, palet warna, tipografi, dan panduan visual.",
            "Membangun UI library dan dokumentasi desain untuk implementasi yang konsisten dan handoff ke developer."
          ]
        },
        {
          "role": "UI/UX Designer",
          "org": "PT. Media Baru Internasional",
          "when": "Jul 2021 - Okt 2022",
          "where": "Jakarta",
          "about": "",
          "points": [
            "Membangun fungsi desain sebagai lead designer, membentuk alur kerja desain dan mendukung proses pengembangan produk.",
            "Menyempurnakan antarmuka produk digital lewat praktik desain yang aksesibel, pertimbangan usability, dan perbaikan visual.",
            "Menyusun dokumentasi desain untuk mendukung kolaborasi tim desain dan development."
          ]
        },
        {
          "role": "UI/UX Designer",
          "org": "Apple Developer Academy, UC",
          "when": "Feb 2021 - Des 2021",
          "where": "Surabaya",
          "about": "",
          "points": [
            "Mendesain, membuat prototype, dan merilis 6 aplikasi mobile dari riset sampai testing bersama tim lintas fungsi.",
            "Terpilih di 2 tim pengembangan terkurasi, menerapkan Agile dan Scrum untuk memperkuat kolaborasi desain dan development.",
            "Memimpin usability testing dengan 10+ pengguna nyata untuk memvalidasi keputusan desain.",
            "Leader Employability SIG."
          ]
        },
        {
          "role": "Sarjana Terapan Komputer",
          "org": "Politeknik Elektronika Negeri Surabaya (PENS)",
          "when": "2016 - 2020",
          "where": "Surabaya",
          "about": "D4 Teknologi Game.",
          "points": []
        }
      ],
      "skillList": [
        {
          "k": "Desain & UX",
          "v": "UI Design · Interaction Design · UX Research · Prototyping · UI Libraries · Usability Testing"
        },
        {
          "k": "Visual & brand",
          "v": "Visual Design · Brand Identity · Graphic Design · Editorial Design"
        },
        {
          "k": "Tools & teknologi",
          "v": "Figma · Web Development Fundamentals · AI Assisted Prototyping & Deployment · Canva"
        }
      ]
    },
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
    tabWrite: "tulis",
    tabBoard: "lihat notes",
    boardEmpty: "belum ada notes. jadi yang pertama, yuk!",
    boardLoading: "lagi ambil notes…",
    boardError: "papannya belum bisa dibuka. coba lagi nanti, ya?",
    boardMeta: "20 notes terbaru dari para pengunjung",
    sending: "menempel…",
    noteTooFast: "wah, banyak banget notesnya. istirahat dulu sebentar 😄",
    noteRejected: "hmm, tulis yang baik-baik dan tanpa link, ya?",
    noteFailed: "yah, notesnya belum nempel. coba lagi?",
    langSay: "oke, pakai Bahasa Indonesia ya 🇮🇩",
    dialogue: [
      "Makasih udah mampir! Hari-hariku biasanya diisi ngulik visual dan memastikan tiap pengalaman digital yang kubuat punya maksud. Aku suka bikin visual yang terasa manusiawi dan dibuat dengan penuh pertimbangan.",
      "Aku UI/UX designer dari Sidoarjo, Jawa Timur. Biasanya aku pegang semuanya dari awal sampai akhir: visual, UX, sampai dokumentasi yang jarang ada yang mau nulis.",
      "Oh iya, semua yang ada di meja ini bisa diklik. Jadi, mau ngapain nih?",
    ],
  },
};
