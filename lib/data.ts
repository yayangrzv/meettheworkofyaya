import type {
  Exploration,
  ProcessStep,
  Project,
  SkillGroup,
  TimelineEntry,
  WritingPost,
} from "./types";

export const projects: Project[] = [
  {
    slug: "datahive",
    num: "001",
    kind: { en: "Data infrastructure platform", id: "Platform infrastruktur data" },
    title: "Datahive",
    metaShort: "Landing · 2025",
    tags: ["Landing page", "Data viz", "Enterprise"],
    tagline: {
      en: "An enterprise data lakehouse that had to read as credible to people who buy infrastructure for a living.",
      id: "Data lakehouse enterprise yang harus terasa kredibel di mata orang yang sehari-harinya membeli infrastruktur.",
    },
    blurb: {
      en: "Enterprise data lakehouse for Indonesian institutions that need to unify, govern, and activate data at scale. Hero, platform architecture visualisation, and solution framing.",
      id: "Platform data lakehouse untuk institusi Indonesia yang perlu menyatukan, mengatur, dan mengaktifkan data dalam skala besar. Hero, visualisasi arsitektur platform, dan penyusunan solusi.",
    },
    heroSlotLabel: "FULL LANDING PAGE — DESKTOP",
    gridSlotLabel: "HERO + PLATFORM ARCHITECTURE VISUALISATION",
    externalLink: {
      href: "https://datahive.id",
      label: { en: "Visit Datahive.id", id: "Kunjungi Datahive.id" },
    },
    meta: {
      role: { en: "UI/UX Designer", id: "UI/UX Designer" },
      company: "PT Virtue Digital Indonesia (val.id)",
      period: "2025 — Present",
      scope: { en: "Landing page, visual system", id: "Landing page, sistem visual" },
    },
    overview: {
      en: "Datahive is an enterprise data lakehouse platform built for Indonesian institutions that need to unify, govern, and activate data at scale. As part of my work at PT. Virtue Digital Indonesia, I contributed to the UI/UX and visual design of the landing page.\n\nThe challenge was making a deeply technical product feel credible and navigable to enterprise decision-makers without oversimplifying what sits underneath. I worked across sections including the hero, platform architecture visualisation, and solution framing, with a visual direction that leans into a terminal/system-monitor aesthetic to reflect the product's infrastructure identity.",
      id: "Datahive adalah platform data lakehouse enterprise yang dibangun untuk institusi Indonesia yang perlu menyatukan, mengatur, dan mengaktifkan data dalam skala besar. Sebagai bagian dari pekerjaan saya di PT. Virtue Digital Indonesia, saya berkontribusi pada desain UI/UX dan visual landing page-nya.\n\nTantangan utamanya adalah membuat produk yang sangat teknis terasa kredibel dan mudah dinavigasi oleh pengambil keputusan enterprise, tanpa menyederhanakan apa yang ada di baliknya secara berlebihan. Saya mengerjakan beberapa bagian termasuk hero, visualisasi arsitektur platform, dan penyusunan solusi, dengan arah visual yang condong ke estetika terminal/system-monitor untuk merefleksikan identitas infrastruktur produk ini.",
    },
    role: {
      en: "I owned the UI and visual design of the page and worked section by section with the product team, who held the technical narrative, and the dev team, who set what was buildable. Most of my time went to the architecture visualisation: turning an internal diagram into something a non-engineer executive can follow in one pass.",
      id: "Saya memegang desain UI dan visual halaman ini, bekerja per bagian bersama tim produk yang memegang narasi teknis, dan tim dev yang menentukan apa yang bisa dibangun. Sebagian besar waktu saya habis di visualisasi arsitektur: mengubah diagram internal menjadi sesuatu yang bisa diikuti eksekutif non-engineer dalam satu kali baca.",
    },
    team: [
      {
        label: { en: "Me", id: "Saya" },
        description: {
          en: "UI design, visual direction, architecture visualisation, responsive specs",
          id: "Desain UI, arah visual, visualisasi arsitektur, spesifikasi responsif",
        },
      },
      {
        label: { en: "Product", id: "Produk" },
        description: {
          en: "Positioning, technical accuracy, section priority",
          id: "Positioning, akurasi teknis, prioritas bagian",
        },
      },
      {
        label: { en: "Engineering", id: "Engineering" },
        description: {
          en: "Feasibility review, implementation, motion constraints",
          id: "Tinjauan kelayakan, implementasi, batasan motion",
        },
      },
    ],
    explore: {
      en: "I started with low-fidelity blocks to settle the reading order before touching any styling — how much architecture detail belongs above the fold, and where the proof points sit relative to the pitch. Three directions were explored before the terminal-leaning one was chosen.",
      id: "Saya mulai dengan blok lo-fi untuk menetapkan urutan baca sebelum menyentuh styling — seberapa banyak detail arsitektur yang layak berada di above the fold, dan di mana proof point diletakkan relatif terhadap pitch. Tiga arah dieksplorasi sebelum arah yang condong ke terminal dipilih.",
    },
    sketches: [
      { label: { en: "Wireframe — hero + architecture placement", id: "Wireframe — penempatan hero + arsitektur" } },
      { label: { en: "Direction A — neutral enterprise SaaS", id: "Arah A — SaaS enterprise netral" } },
      { label: { en: "Direction B — terminal / system monitor (chosen)", id: "Arah B — terminal / system monitor (terpilih)" } },
    ],
    iterations: [
      {
        title: { en: "Architecture diagram: literal → layered", id: "Diagram arsitektur: literal → berlapis" },
        body: {
          en: "The first pass mirrored the engineering diagram one-to-one and read as noise. The revision grouped it into three named layers with progressive labelling, so a reader gets the shape first and the components second.",
          id: "Iterasi pertama meniru diagram engineering satu-lawan-satu dan terasa seperti noise. Revisinya mengelompokkan menjadi tiga lapisan bernama dengan pelabelan progresif, sehingga pembaca menangkap bentuknya dulu, baru komponennya.",
        },
      },
      {
        title: { en: "Hero: feature list → single claim", id: "Hero: daftar fitur → satu klaim" },
        body: {
          en: "An early hero listed capabilities. Testing it internally showed people skipping it entirely, so it was reduced to one claim plus a live-looking system readout, with capabilities pushed into the solution cards below.",
          id: "Hero awal mendaftar kapabilitas. Uji internal menunjukkan orang melewatkannya begitu saja, jadi diperkecil menjadi satu klaim ditambah tampilan readout sistem yang terasa live, dengan kapabilitas dipindahkan ke kartu solusi di bawahnya.",
        },
      },
    ],
    handoff: {
      en: "Every section shipped with responsive behaviour documented at three breakpoints, a token sheet for the terminal palette, and annotated notes on which elements animate and which stay static. Component states were built in Figma so the dev team could pull directly rather than measure from screenshots.",
      id: "Setiap bagian dikirim dengan perilaku responsif yang terdokumentasi pada tiga breakpoint, lembar token untuk palet terminal, dan catatan beranotasi tentang elemen mana yang beranimasi dan mana yang statis. State komponen dibangun di Figma agar tim dev bisa mengambil langsung, bukan mengukur dari screenshot.",
    },
    deliverables: [
      { en: "Desktop, tablet, mobile layouts", id: "Layout desktop, tablet, mobile" },
      { en: "Terminal palette + type tokens", id: "Palet terminal + token tipografi" },
      { en: "Motion notes per section", id: "Catatan motion per bagian" },
      { en: "Annotated dev handoff file", id: "File handoff dev beranotasi" },
      { en: "Asset export set", id: "Set ekspor aset" },
    ],
    reflection: {
      en: "Technical products don't need to be simplified — they need to be sequenced. Once the architecture was ordered into layers, nothing had to be removed for it to become readable.",
      id: "Produk teknis tidak perlu disederhanakan — ia perlu diurutkan. Setelah arsitektur ditata menjadi lapisan, tidak ada yang perlu dihilangkan agar menjadi terbaca.",
    },
  },
  {
    slug: "responapp",
    num: "002",
    kind: { en: "AI WhatsApp CRM", id: "CRM WhatsApp berbasis AI" },
    title: "ResponApp",
    metaShort: "Landing · 2025",
    tags: ["Landing page", "AI product", "SMB"],
    tagline: {
      en: "Making an AI product feel approachable to business owners who have never written a prompt.",
      id: "Membuat produk AI terasa mudah didekati oleh pemilik bisnis yang belum pernah menulis prompt.",
    },
    blurb: {
      en: "AI-powered WhatsApp chatbot platform for mid-size Indonesian businesses in property, hospitality, salon, and healthcare. Problem framing, setup flow, industry templates.",
      id: "Platform chatbot WhatsApp berbasis AI untuk bisnis menengah di properti, hospitality, salon, dan kesehatan. Problem framing, alur setup, dan showcase template industri.",
    },
    heroSlotLabel: "FULL LANDING PAGE — DESKTOP",
    gridSlotLabel: "SETUP FLOW + INDUSTRY TEMPLATE SHOWCASE",
    externalLink: {
      href: "https://respon.app",
      label: { en: "Visit Respon.app", id: "Kunjungi Respon.app" },
    },
    meta: {
      role: { en: "UI/UX Designer", id: "UI/UX Designer" },
      company: "PT Virtue Digital Indonesia (val.id)",
      period: "Present",
      scope: { en: "Landing page, flow visualisation", id: "Landing page, visualisasi alur" },
    },
    overview: {
      en: "ResponApp is an AI-powered WhatsApp chatbot platform built for mid-size Indonesian businesses in sectors like property, hospitality, salon, and healthcare. As part of my work at PT. Virtue Digital Indonesia, I contributed to the UI/UX and visual design of the landing page.\n\nThe main challenge was making an AI product feel approachable to non-technical business owners while still conveying its modern, automation-first identity. I worked on the problem-framing section, setup flow visualisation, and industry template showcases, with a visual direction that balances a tech-forward aesthetic with plain, direct language.",
      id: "ResponApp adalah platform chatbot WhatsApp berbasis AI yang dibangun untuk bisnis menengah Indonesia di sektor seperti properti, hospitality, salon, dan kesehatan. Sebagai bagian dari pekerjaan saya di PT. Virtue Digital Indonesia, saya berkontribusi pada desain UI/UX dan visual landing page-nya.\n\nTantangan utamanya adalah membuat produk AI terasa mudah didekati oleh pemilik bisnis yang non-teknis, sambil tetap menyampaikan identitasnya yang modern dan automation-first. Saya mengerjakan bagian problem-framing, visualisasi alur setup, dan showcase template industri, dengan arah visual yang menyeimbangkan estetika tech-forward dengan bahasa yang lugas dan langsung.",
    },
    role: {
      en: "I designed the page end to end on the visual side and pushed hardest on the problem-framing section — the part that has to earn attention before any feature is mentioned. Copy was a joint effort: I proposed the structure, the product team supplied the domain wording, and we cut anything that needed explaining twice.",
      id: "Saya mendesain halaman ini secara end-to-end dari sisi visual dan paling banyak mendorong bagian problem-framing — bagian yang harus merebut perhatian sebelum satu fitur pun disebut. Copywriting dikerjakan bersama: saya mengusulkan strukturnya, tim produk memberi istilah domainnya, dan kami memotong apa pun yang perlu dijelaskan dua kali.",
    },
    team: [
      {
        label: { en: "Me", id: "Saya" },
        description: {
          en: "UI design, setup-flow visualisation, template showcase, copy structure",
          id: "Desain UI, visualisasi alur setup, showcase template, struktur copy",
        },
      },
      {
        label: { en: "Product", id: "Produk" },
        description: {
          en: "Segment insight, domain wording, feature scope",
          id: "Insight segmen, istilah domain, cakupan fitur",
        },
      },
      {
        label: { en: "Engineering", id: "Engineering" },
        description: {
          en: "Component build, interaction limits",
          id: "Pembangunan komponen, batasan interaksi",
        },
      },
    ],
    explore: {
      en: "Sketches focused on one question: does the page open with the pain or the product? Two structures were mocked and compared side by side, plus several treatments for showing a chatbot conversation without a screenshot dump.",
      id: "Sketsa berfokus pada satu pertanyaan: apakah halaman ini dibuka dengan masalah atau dengan produk? Dua struktur dibuat mock-up dan dibandingkan berdampingan, ditambah beberapa treatment untuk menampilkan percakapan chatbot tanpa tumpukan screenshot.",
    },
    sketches: [
      { label: { en: "Wireframe — pain-first vs product-first opening", id: "Wireframe — pembuka pain-first vs product-first" } },
      { label: { en: "Setup flow: three-step visualisation", id: "Alur setup: visualisasi tiga langkah" } },
      { label: { en: "Industry templates — card grid study", id: "Template industri — studi grid kartu" } },
    ],
    iterations: [
      {
        title: { en: "Setup flow: screenshots → three named steps", id: "Alur setup: screenshot → tiga langkah bernama" },
        body: {
          en: "Real product screenshots made the setup look heavier than it is. Replacing them with three abstracted steps and one representative chat bubble kept the promise of 'set up in an afternoon' believable.",
          id: "Screenshot produk asli membuat proses setup terlihat lebih berat dari kenyataannya. Menggantinya dengan tiga langkah abstrak dan satu bubble chat representatif menjaga janji 'siap dalam satu sore' tetap kredibel.",
        },
      },
      {
        title: { en: "Industry templates: one grid → segmented tabs", id: "Template industri: satu grid → tab tersegmentasi" },
        body: {
          en: "A single grid of every template made no segment feel addressed. Grouping by industry meant a salon owner sees salon examples first, which changed the page from a catalogue into a recommendation.",
          id: "Satu grid berisi semua template membuat tidak ada segmen yang merasa disasar. Mengelompokkan per industri berarti pemilik salon melihat contoh salon lebih dulu, yang mengubah halaman ini dari katalog menjadi rekomendasi.",
        },
      },
    ],
    handoff: {
      en: "The page was delivered as a component-based Figma file with each section responsive at three breakpoints, plus a short guide on how to add a new industry template without breaking layout rhythm — the section the marketing team edits most.",
      id: "Halaman ini diserahkan sebagai file Figma berbasis komponen dengan setiap bagian responsif di tiga breakpoint, ditambah panduan singkat cara menambah template industri baru tanpa merusak ritme layout — bagian yang paling sering diedit tim marketing.",
    },
    deliverables: [
      { en: "Responsive section library", id: "Pustaka bagian responsif" },
      { en: "Chat-bubble component set", id: "Set komponen chat-bubble" },
      { en: "Template card guidelines", id: "Panduan kartu template" },
      { en: "Copy structure doc", id: "Dokumen struktur copy" },
      { en: "Handoff walkthrough", id: "Walkthrough handoff" },
    ],
    reflection: {
      en: "Approachability came from subtraction in the copy, not softness in the visuals. The interface could stay tech-forward as long as every sentence said one plain thing.",
      id: "Kemudahan didekati datang dari pengurangan pada copy, bukan dari melunakkan visual. Antarmuka bisa tetap tech-forward selama setiap kalimat menyampaikan satu hal yang lugas.",
    },
  },
  {
    slug: "valid",
    num: "003",
    kind: { en: "Company landing page", id: "Landing page perusahaan" },
    title: "Val.id",
    metaShort: "Landing · 2025",
    tags: ["Landing page", "Brand", "Enterprise"],
    tagline: {
      en: "One page carrying software development, data management, and AI systems without flattening any of them.",
      id: "Satu halaman yang membawa software development, data management, dan sistem AI tanpa meratakan satu pun.",
    },
    blurb: {
      en: "The company's primary digital touchpoint. Translating a technically complex value proposition into a layout enterprise clients can scan without losing depth.",
      id: "Titik sentuh digital utama perusahaan. Menerjemahkan value proposition yang teknis dan padat menjadi layout yang bisa dipindai klien enterprise tanpa kehilangan kedalamannya.",
    },
    heroSlotLabel: "FULL LANDING PAGE — DESKTOP",
    gridSlotLabel: "HERO + SOLUTION CARDS + CASE STUDY AREA",
    externalLink: {
      href: "https://val.id",
      label: { en: "Visit Val.id", id: "Kunjungi Val.id" },
    },
    meta: {
      role: { en: "UI/UX Designer", id: "UI/UX Designer" },
      company: "PT Virtue Digital Indonesia (val.id)",
      period: "2025 — Present",
      scope: { en: "Hero, solution cards, case studies", id: "Hero, kartu solusi, studi kasus" },
    },
    overview: {
      en: "In my current role at PT. Virtue Digital Indonesia, I contributed to the design of the company's official landing page, val.id — the primary digital touchpoint for Valid's integrated technology services spanning software development, data management, and AI systems.\n\nThe core challenge was translating a technically complex value proposition into a layout that communicates clearly to enterprise clients without losing the depth of what Valid actually does. I worked across key sections including the hero, solution cards, and case study area, collaborating closely with the product and dev team throughout.",
      id: "Dalam peran saya saat ini di PT. Virtue Digital Indonesia, saya berkontribusi pada desain landing page resmi perusahaan, val.id — titik sentuh digital utama untuk layanan teknologi terintegrasi Valid yang mencakup software development, data management, dan sistem AI.\n\nTantangan utamanya adalah menerjemahkan value proposition yang teknis dan padat menjadi layout yang berkomunikasi jelas kepada klien enterprise tanpa kehilangan kedalaman dari apa yang sebenarnya dikerjakan Valid. Saya mengerjakan bagian-bagian kunci termasuk hero, kartu solusi, dan area studi kasus, bekerja sama erat dengan tim produk dan dev sepanjang prosesnya.",
    },
    role: {
      en: "As the designer on the page I set the section rhythm and the solution-card system, then worked through several rounds with stakeholders who each wanted their service line represented first. The solution came from designing a card that reads equally well in any position.",
      id: "Sebagai desainer di halaman ini saya menetapkan ritme antar bagian dan sistem kartu solusi, lalu melalui beberapa putaran dengan stakeholder yang masing-masing ingin lini layanannya ditampilkan lebih dulu. Solusinya datang dari merancang kartu yang tetap terbaca baik di posisi mana pun.",
    },
    team: [
      {
        label: { en: "Me", id: "Saya" },
        description: {
          en: "Section rhythm, hero, solution card system, case study area",
          id: "Ritme bagian, hero, sistem kartu solusi, area studi kasus",
        },
      },
      {
        label: { en: "Product", id: "Produk" },
        description: {
          en: "Service positioning, stakeholder alignment",
          id: "Positioning layanan, penyelarasan stakeholder",
        },
      },
      {
        label: { en: "Engineering", id: "Engineering" },
        description: { en: "Build, performance budget", id: "Pembangunan, budget performa" },
      },
    ],
    explore: {
      en: "Early exploration tested how many service lines can sit on one screen before they compete. I wireframed a three-card, a five-card, and a scrolling-row version, then checked each against the real service copy rather than lorem.",
      id: "Eksplorasi awal menguji berapa banyak lini layanan yang bisa muat dalam satu layar sebelum saling bersaing. Saya membuat wireframe versi tiga kartu, lima kartu, dan baris scroll, lalu mengecek masing-masing dengan copy layanan asli, bukan lorem ipsum.",
    },
    sketches: [
      { label: { en: "Wireframe — service line hierarchy", id: "Wireframe — hierarki lini layanan" } },
      { label: { en: "Solution card: three variants", id: "Kartu solusi: tiga varian" } },
      { label: { en: "Case study area — layout study", id: "Area studi kasus — studi layout" } },
    ],
    iterations: [
      {
        title: { en: "Solution cards: ranked → parallel", id: "Kartu solusi: berperingkat → paralel" },
        body: {
          en: "The first layout implied a hierarchy between service lines that the business did not want. Reworking the cards to be visually parallel, with depth living inside each card instead of in its size, ended a long alignment discussion.",
          id: "Layout pertama menyiratkan hierarki antar lini layanan yang tidak diinginkan bisnis. Merombak kartu agar terlihat paralel secara visual, dengan kedalaman ada di dalam masing-masing kartu bukan di ukurannya, mengakhiri diskusi penyelarasan yang panjang.",
        },
      },
      {
        title: { en: "Case studies: logo wall → named outcomes", id: "Studi kasus: dinding logo → hasil bernama" },
        body: {
          en: "A logo wall proved nothing to enterprise readers. Replacing it with three named engagements and one concrete outcome each made the section short and far harder to dismiss.",
          id: "Dinding logo tidak membuktikan apa pun bagi pembaca enterprise. Menggantinya dengan tiga engagement bernama dan satu hasil konkret masing-masing membuat bagian ini singkat dan jauh lebih sulit diabaikan.",
        },
      },
    ],
    handoff: {
      en: "Sections were documented as a reusable set so future service lines can be added without a redesign, with spacing rules written down rather than implied and an editing note for the non-designers who maintain the page.",
      id: "Bagian-bagian didokumentasikan sebagai satu set yang bisa dipakai ulang sehingga lini layanan baru bisa ditambahkan tanpa redesign, dengan aturan spacing yang ditulis eksplisit dan catatan pengeditan untuk non-desainer yang memelihara halaman ini.",
    },
    deliverables: [
      { en: "Reusable section set", id: "Set bagian yang bisa dipakai ulang" },
      { en: "Solution card component", id: "Komponen kartu solusi" },
      { en: "Spacing + rhythm rules", id: "Aturan spacing + ritme" },
      { en: "Editing guide for marketing", id: "Panduan edit untuk tim marketing" },
      { en: "Responsive specs", id: "Spesifikasi responsif" },
    ],
    reflection: {
      en: "When stakeholders disagree on order, the fix is usually a component that doesn't care about order. Designing for parallel importance solved a political problem structurally.",
      id: "Saat stakeholder berbeda pendapat soal urutan, solusinya biasanya komponen yang tidak peduli urutan. Mendesain untuk kepentingan yang paralel menyelesaikan masalah politis secara struktural.",
    },
  },
  {
    slug: "fleet",
    num: "004",
    kind: { en: "Transportation management platform", id: "Platform manajemen transportasi" },
    title: "Fleet Monitoring",
    metaShort: "Product · 2022—",
    tags: ["Dashboard", "Mobile", "Design system"],
    tagline: {
      en: "Real-time monitoring that has to stay readable at 2am, on a phone, in a warehouse.",
      id: "Monitoring real-time yang harus tetap terbaca pukul 2 pagi, di ponsel, di dalam gudang.",
    },
    blurb: {
      en: "Dashboards and mobile modules for transportation management, with real-time monitoring integrated across web and mobile systems.",
      id: "Dashboard dan modul mobile untuk manajemen transportasi, dengan monitoring real-time yang terintegrasi antara sistem web dan mobile.",
    },
    heroSlotLabel: "FLEET DASHBOARD — DESKTOP OVERVIEW",
    gridSlotLabel: "DASHBOARD OVERVIEW + MOBILE MODULE",
    externalLink: {
      href: "mailto:yayangrahmadina@gmail.com",
      label: { en: "Request walkthrough", id: "Minta walkthrough" },
    },
    meta: {
      role: { en: "UI/UX Designer", id: "UI/UX Designer" },
      company: "PT Virtue Digital Indonesia",
      period: "Nov 2022 — Present",
      scope: { en: "Web dashboard + mobile modules", id: "Dashboard web + modul mobile" },
    },
    overview: {
      en: "Designed and optimised dashboards and mobile modules for transportation management, ensuring seamless integration between web and mobile systems with real-time monitoring.\n\nThe operational reality shaped every decision: users check the dashboard in short, interrupted glances, often on a phone, often while something is already going wrong. The design work was less about adding views and more about making the state of the fleet legible in under three seconds.",
      id: "Merancang dan mengoptimalkan dashboard serta modul mobile untuk manajemen transportasi, memastikan integrasi yang mulus antara sistem web dan mobile dengan monitoring real-time.\n\nRealita operasional membentuk setiap keputusan: pengguna mengecek dashboard dalam sekilas yang singkat dan terputus, sering di ponsel, sering saat sesuatu sudah terlanjur salah. Pekerjaan desainnya bukan soal menambah tampilan, melainkan membuat kondisi armada terbaca dalam waktu kurang dari tiga detik.",
    },
    role: {
      en: "I worked across the web dashboard and the mobile modules, and built the reusable UI library both share. That included partnering with engineering on which components could be genuinely shared and which needed a platform-specific version.",
      id: "Saya mengerjakan dashboard web dan modul mobile, serta membangun UI library yang bisa dipakai bersama keduanya. Ini termasuk bekerja sama dengan engineering untuk menentukan komponen mana yang benar-benar bisa dibagi dan mana yang butuh versi khusus platform.",
    },
    team: [
      {
        label: { en: "Me", id: "Saya" },
        description: {
          en: "Dashboard + mobile UI, reusable component library, documentation",
          id: "UI dashboard + mobile, component library yang bisa dipakai ulang, dokumentasi",
        },
      },
      {
        label: { en: "Engineering", id: "Engineering" },
        description: {
          en: "Real-time data constraints, component implementation",
          id: "Batasan data real-time, implementasi komponen",
        },
      },
      {
        label: { en: "Project management", id: "Manajemen proyek" },
        description: {
          en: "Client requirements, release scope",
          id: "Kebutuhan klien, cakupan rilis",
        },
      },
    ],
    explore: {
      en: "Exploration focused on the overview screen: what one glance should answer. I sketched several density levels, from a map-first layout to a status-list-first layout, and tested them against the questions operators actually ask.",
      id: "Eksplorasi berfokus pada layar overview: apa yang harus terjawab dalam satu kali lihat. Saya membuat sketsa beberapa tingkat kepadatan, dari layout map-first sampai status-list-first, lalu mengujinya terhadap pertanyaan yang benar-benar diajukan operator.",
    },
    sketches: [
      { label: { en: "Wireframe — map-first vs status-first overview", id: "Wireframe — overview map-first vs status-first" } },
      { label: { en: "Status density study", id: "Studi kepadatan status" } },
      { label: { en: "Mobile module — glance view", id: "Modul mobile — tampilan sekilas" } },
    ],
    iterations: [
      {
        title: { en: "Overview: everything visible → exceptions first", id: "Overview: semua terlihat → pengecualian dulu" },
        body: {
          en: "The initial dashboard showed every vehicle equally. Reordering it so anomalies surface first, with the healthy fleet collapsed into a count, matched how operators work: they look for what's wrong, not for what's fine.",
          id: "Dashboard awal menampilkan setiap kendaraan secara setara. Menata ulang agar anomali muncul lebih dulu, dengan armada yang sehat diringkas jadi satu angka, cocok dengan cara kerja operator: mereka mencari yang salah, bukan yang baik-baik saja.",
        },
      },
      {
        title: { en: "Mobile module: shrunken dashboard → single task per screen", id: "Modul mobile: dashboard yang diperkecil → satu tugas per layar" },
        body: {
          en: "Compressing the desktop layout onto mobile failed in the field. Splitting it into one task per screen, with the status summary always pinned, made it usable one-handed.",
          id: "Memampatkan layout desktop ke mobile gagal di lapangan. Memecahnya menjadi satu tugas per layar, dengan ringkasan status yang selalu ter-pin, membuatnya bisa dipakai dengan satu tangan.",
        },
      },
    ],
    handoff: {
      en: "The component library ships with usage rules, state coverage, and documentation written for developers, project managers, and stakeholders alike — the version that made handover a meeting instead of a project.",
      id: "Component library dikirim dengan aturan penggunaan, cakupan state, dan dokumentasi yang ditulis untuk developer, project manager, maupun stakeholder — versi yang membuat handover menjadi satu rapat, bukan proyek tersendiri.",
    },
    deliverables: [
      { en: "Shared web + mobile component library", id: "Component library bersama web + mobile" },
      { en: "State coverage matrix", id: "Matriks cakupan state" },
      { en: "Design documentation set", id: "Set dokumentasi desain" },
      { en: "Handover walkthroughs", id: "Walkthrough handover" },
      { en: "Release-by-release specs", id: "Spesifikasi per rilis" },
    ],
    reflection: {
      en: "Monitoring tools are read, not browsed. Designing for the interrupted glance changed the information order more than any visual decision did.",
      id: "Tools monitoring itu dibaca, bukan dijelajahi. Mendesain untuk sekali lihat yang terputus mengubah urutan informasi lebih banyak daripada keputusan visual apa pun.",
    },
  },
  {
    slug: "public-sector",
    num: "005",
    kind: { en: "Institutional workflow applications", id: "Aplikasi alur kerja institusi" },
    title: "Public Sector Tools",
    metaShort: "Product · 2023—",
    tags: ["Public sector", "Service design", "Flows"],
    tagline: {
      en: "Change requests from institutions, translated into flows that match how the organisation actually runs.",
      id: "Change request dari institusi, diterjemahkan menjadi alur yang cocok dengan cara organisasi itu sebenarnya berjalan.",
    },
    blurb: {
      en: "Institutional projects where change requests become intuitive user flows, with design solutions aligned to existing organisational processes.",
      id: "Project institusional di mana change request diterjemahkan menjadi user flow yang intuitif, dengan solusi desain yang selaras dengan proses organisasi yang berjalan.",
    },
    heroSlotLabel: "USER FLOW DIAGRAM — APPROVAL PROCESS",
    gridSlotLabel: "USER FLOW DIAGRAM + INTERFACE SCREENS",
    externalLink: {
      href: "mailto:yayangrahmadina@gmail.com",
      label: { en: "Ask about this work", id: "Tanya tentang proyek ini" },
    },
    meta: {
      role: { en: "UI/UX Designer", id: "UI/UX Designer" },
      company: "PT Virtue Digital Indonesia",
      period: "2023 — Present",
      scope: { en: "User flows, interface design", id: "User flow, desain antarmuka" },
    },
    overview: {
      en: "Supported institutional projects by translating change requests into intuitive user flows and aligning design solutions with organisational processes.\n\nPublic sector work has a specific constraint: the process usually exists in regulation before it exists in software, and it cannot simply be redesigned. The work is finding where the interface can absorb complexity so the person using it doesn't have to memorise the rules.",
      id: "Mendukung project institusional dengan menerjemahkan change request menjadi user flow yang intuitif dan menyelaraskan solusi desain dengan proses organisasi.\n\nPekerjaan sektor publik punya batasan khusus: prosesnya biasanya sudah ada dalam regulasi sebelum ada dalam software, dan tidak bisa begitu saja didesain ulang. Pekerjaannya adalah menemukan di mana antarmuka bisa menyerap kompleksitas agar penggunanya tidak perlu menghafal aturan.",
    },
    role: {
      en: "I sat between the institutional stakeholders who own the process and the engineering team building against it, turning written change requests into flows both sides could agree on before any screen was designed.",
      id: "Saya berada di antara stakeholder institusi yang memiliki proses dan tim engineering yang membangunnya, mengubah change request tertulis menjadi alur yang bisa disepakati kedua pihak sebelum satu layar pun didesain.",
    },
    team: [
      {
        label: { en: "Me", id: "Saya" },
        description: {
          en: "Flow mapping, interface design, documentation, stakeholder walkthroughs",
          id: "Pemetaan alur, desain antarmuka, dokumentasi, walkthrough stakeholder",
        },
      },
      {
        label: { en: "Institution", id: "Institusi" },
        description: {
          en: "Process ownership, regulatory constraints, approval",
          id: "Kepemilikan proses, batasan regulasi, persetujuan",
        },
      },
      {
        label: { en: "Engineering", id: "Engineering" },
        description: {
          en: "System limits, data model, implementation",
          id: "Batasan sistem, model data, implementasi",
        },
      },
    ],
    explore: {
      en: "Almost every project started in FigJam rather than Figma: mapping the current process with the people who run it, marking where steps exist for regulatory reasons and where they exist out of habit. Only the second kind is negotiable.",
      id: "Hampir setiap project dimulai di FigJam, bukan Figma: memetakan proses yang berjalan bersama orang-orang yang menjalankannya, menandai langkah mana yang ada karena alasan regulasi dan mana yang ada karena kebiasaan. Hanya jenis kedua yang bisa dinegosiasikan.",
    },
    sketches: [
      { label: { en: "Current-state process map (FigJam)", id: "Peta proses kondisi saat ini (FigJam)" } },
      { label: { en: "Proposed flow — approval path", id: "Alur usulan — jalur persetujuan" } },
      { label: { en: "Form structure exploration", id: "Eksplorasi struktur formulir" } },
    ],
    iterations: [
      {
        title: { en: "Approval flow: one long form → staged submission", id: "Alur persetujuan: satu form panjang → pengiriman bertahap" },
        body: {
          en: "A single form mirrored the paper process and had a high abandonment rate mid-way. Staging it to match the real approval checkpoints let people save progress at the same points the institution already recognises.",
          id: "Satu form tunggal meniru proses kertas dan punya tingkat abandon yang tinggi di tengah jalan. Membaginya bertahap sesuai checkpoint persetujuan yang nyata membuat orang bisa menyimpan progres di titik yang sudah dikenali institusi.",
        },
      },
      {
        title: { en: "Status language: internal codes → plain wording", id: "Bahasa status: kode internal → kata-kata sederhana" },
        body: {
          en: "Screens initially used the institution's internal status codes. Pairing each code with a plain sentence about what happens next cut a large share of support questions without changing the underlying process.",
          id: "Layar awalnya menggunakan kode status internal institusi. Memasangkan setiap kode dengan kalimat sederhana tentang apa yang terjadi selanjutnya memangkas sebagian besar pertanyaan dukungan tanpa mengubah proses yang mendasarinya.",
        },
      },
    ],
    handoff: {
      en: "Each project closed with a flow document that both the institution and the engineering team signed off on, so future change requests could be discussed against a shared reference instead of re-litigated.",
      id: "Setiap project ditutup dengan dokumen alur yang ditandatangani baik institusi maupun tim engineering, sehingga change request di masa depan bisa dibahas dengan referensi bersama, bukan diperdebatkan ulang dari awal.",
    },
    deliverables: [
      { en: "Current + proposed flow maps", id: "Peta alur kondisi saat ini + usulan" },
      { en: "Screen specs per flow step", id: "Spesifikasi layar per langkah alur" },
      { en: "Status language glossary", id: "Glosarium bahasa status" },
      { en: "Stakeholder walkthrough deck", id: "Deck walkthrough stakeholder" },
      { en: "Signed-off flow document", id: "Dokumen alur yang disetujui" },
    ],
    reflection: {
      en: "In institutional work the interface is the last place to solve a problem. Most of the wins came from mapping the process honestly with the people who live inside it.",
      id: "Dalam pekerjaan institusional, antarmuka adalah tempat terakhir untuk menyelesaikan masalah. Sebagian besar kemenangan datang dari memetakan proses secara jujur bersama orang-orang yang hidup di dalamnya.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  const nextIndex = (index + 1) % projects.length;
  return projects[nextIndex];
}

export const stats: { number: string; label: { en: string; id: string } }[] = [
  { number: "3+", label: { en: "Years designing", id: "Tahun berpraktik" } },
  { number: "6", label: { en: "Mobile apps shipped", id: "Aplikasi mobile dirilis" } },
  { number: "5+", label: { en: "Freelance clients", id: "Klien freelance" } },
  { number: "10+", label: { en: "Usability tests led", id: "Usability test dipimpin" } },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: { en: "Understand", id: "Pahami" },
    description: {
      en: "Time with the people who know the process best. In complex products the domain is always heavier than the interface.",
      id: "Duduk bersama orang yang paling paham prosesnya. Di produk kompleks, domainnya selalu lebih berat daripada antarmukanya.",
    },
  },
  {
    number: "02",
    title: { en: "Explore", id: "Eksplorasi" },
    description: {
      en: "Lo-fi first, several directions, no styling. Reading order gets settled before a single colour is chosen.",
      id: "Lo-fi dulu, banyak arah, tanpa styling. Urutan baca diputuskan sebelum satu warna pun dipilih.",
    },
  },
  {
    number: "03",
    title: { en: "Refine", id: "Rapikan" },
    description: {
      en: "Details, rhythm, and states. This is where the big decisions get tested by small things.",
      id: "Detail, ritme, dan state. Di sini keputusan besar diuji oleh hal-hal kecil.",
    },
  },
  {
    number: "04",
    title: { en: "Document", id: "Dokumentasikan" },
    description: {
      en: "Component libraries, spacing rules, handoff notes. A good handover feels boring, which is the point.",
      id: "Component library, aturan spacing, catatan handoff. Handover yang baik terasa membosankan, dan itu tujuannya.",
    },
  },
];

export const timeline: TimelineEntry[] = [
  {
    dates: { en: "NOV 2022 — PRESENT", id: "NOV 2022 — SEKARANG" },
    role: { en: "UI/UX Designer", id: "UI/UX Designer" },
    description: {
      en: "PT. Virtue Digital Indonesia — transportation dashboards, mobile modules, institutional projects, reusable UI libraries and design documentation.",
      id: "PT. Virtue Digital Indonesia — dashboard transportasi, modul mobile, project institusional, UI library yang bisa dipakai ulang, dan dokumentasi desain.",
    },
  },
  {
    dates: { en: "SEPT 2021 — PRESENT", id: "SEPT 2021 — SEKARANG" },
    role: { en: "Designer, Freelance", id: "Designer, Freelance" },
    description: {
      en: "Digital solutions for 5+ clients across industries, translating client feedback into designs aligned with business goals.",
      id: "Solusi digital untuk 5+ klien lintas industri, menerjemahkan masukan klien menjadi desain yang selaras dengan tujuan bisnis.",
    },
  },
  {
    dates: { en: "JULY 2021 — OCT 2022", id: "JULI 2021 — OKT 2022" },
    role: { en: "UI/UX Designer", id: "UI/UX Designer" },
    description: {
      en: "PT. Media Baru Internasional — initiated and led the design team, revamped the company's digital products, built design documentation.",
      id: "PT. Media Baru Internasional — memulai dan memimpin tim desain, merombak produk digital perusahaan, membangun dokumentasi desain.",
    },
  },
  {
    dates: { en: "FEB 2021 — DEC 2021", id: "FEB 2021 — DES 2021" },
    role: { en: "UI/UX Designer", id: "UI/UX Designer" },
    description: {
      en: "Apple Developer Academy, UC — 6 mobile apps delivered, 2 curated teams, usability testing with 10+ users. Leader of Employability SIG.",
      id: "Apple Developer Academy, UC — 6 aplikasi mobile dirilis, 2 tim terkurasi, usability testing dengan 10+ pengguna. Ketua Employability SIG.",
    },
  },
  {
    dates: { en: "2016 — 2020", id: "2016 — 2020" },
    role: { en: "Bachelor of Applied Computer", id: "Sarjana Terapan Komputer" },
    description: {
      en: "D4 Game Technology, PENS.",
      id: "D4 Teknologi Game, PENS.",
    },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: { en: "DESIGN & RESEARCH", id: "DESAIN & RISET" },
    content: {
      en: "UI design, UX research, interaction design, service design, design systems, usability testing, information architecture",
      id: "UI design, UX research, interaction design, service design, design systems, usability testing, information architecture",
    },
  },
  {
    category: { en: "TOOLS & PLATFORMS", id: "TOOLS & PLATFORMS" },
    content: {
      en: "Figma, FigJam, Miro, Framer, Whimsical, Excalidraw, Android & iOS app design",
      id: "Figma, FigJam, Miro, Framer, Whimsical, Excalidraw, Android & iOS app design",
    },
  },
  {
    category: { en: "WAYS OF WORKING", id: "CARA BEKERJA" },
    content: {
      en: "Agile / Scrum, design documentation, cross-functional handover, stakeholder alignment",
      id: "Agile / Scrum, dokumentasi desain, handover lintas fungsi, penyelarasan stakeholder",
    },
  },
  {
    category: { en: "CURRENTLY LEARNING", id: "SEDANG DIPELAJARI" },
    content: {
      en: "Service design and digital transformation for organisations",
      id: "Service design dan transformasi digital untuk organisasi",
    },
  },
];

export const explorations: Exploration[] = [
  {
    slotLabel: { en: "COMPONENT STUDIES", id: "STUDI KOMPONEN" },
    title: { en: "Component studies", id: "Component studies" },
    description: {
      en: "A weekly habit: one component, every state, until it feels right.",
      id: "Latihan mingguan: satu komponen, semua state-nya, sampai terasa benar.",
    },
  },
  {
    slotLabel: { en: "TYPE EXPLORATION", id: "EKSPLORASI TIPOGRAFI" },
    title: { en: "Type in dense UI", id: "Type in dense UI" },
    description: {
      en: "Looking for type scales that stay readable inside packed tables.",
      id: "Mencari skala tipografi yang tetap terbaca di tabel padat.",
    },
  },
  {
    slotLabel: { en: "MOTION SNIPPET", id: "MOTION SNIPPET" },
    title: { en: "Micro-interactions", id: "Micro-interactions" },
    description: {
      en: "Small transitions that explain something rather than just move.",
      id: "Transisi kecil yang menjelaskan sesuatu, bukan sekadar hidup.",
    },
  },
  {
    slotLabel: { en: "SIDE PROJECT", id: "SIDE PROJECT" },
    title: { en: "Floaties.zip", id: "Floaties.zip" },
    description: {
      en: "A bundle of assets and odd little things made outside work hours.",
      id: "Kumpulan aset dan hal-hal aneh yang saya buat di luar jam kerja.",
    },
  },
];

export const writingPosts: WritingPost[] = [
  {
    date: "2025",
    title: { en: "Designing for the interrupted glance", id: "Merancang untuk sekali lihat" },
    excerpt: {
      en: "What monitoring dashboards taught me about information order, and why the healthy state deserves the least space.",
      id: "Apa yang saya pelajari dari dashboard monitoring soal urutan informasi, dan kenapa kondisi normal justru pantas dapat ruang paling kecil.",
    },
    readTime: "6 min",
    href: "https://medium.com/@yayangrzv",
  },
  {
    date: "2025",
    title: { en: "Documentation is a design deliverable", id: "Dokumentasi itu deliverable desain" },
    excerpt: {
      en: "Handover kept turning into a second project until I started treating the docs as part of the work, not the wrap-up.",
      id: "Handover selalu berubah jadi project kedua sampai saya mulai menganggap dokumentasi bagian dari pekerjaan, bukan penutupnya.",
    },
    readTime: "5 min",
    href: "https://medium.com/@yayangrzv",
  },
  {
    date: "2024",
    title: { en: "Working inside a process you can't redesign", id: "Bekerja di dalam proses yang tak bisa dirancang ulang" },
    excerpt: {
      en: "Notes on public-sector projects, regulatory steps, and telling the difference between a rule and a habit.",
      id: "Catatan dari project sektor publik, langkah regulatif, dan cara membedakan aturan dari kebiasaan.",
    },
    readTime: "7 min",
    href: "https://medium.com/@yayangrzv",
  },
];

export const socialLinks = {
  behance: "https://behance.net/yayangrzv",
  dribbble: "https://dribbble.com/yayangrzv",
  medium: "https://medium.com/@yayangrzv",
  linkedin: "https://linkedin.com/in/yayang-rahmadina",
};

export const heroCopy = {
  en: [
    "hi — i'm yayang.",
    "i design interfaces for systems that refuse to be simple. fleet dashboards, data platforms, public sector tools.",
    "the kind of product where a misplaced label costs someone their afternoon.",
    "most of the work happens before the screens: sitting with people who know the process better than i do, then writing it down so the handover isn't a second project.",
    "this site is a work in progress, like most things worth showing.",
  ],
  id: [
    "hai — saya yayang.",
    "saya merancang antarmuka untuk sistem yang menolak jadi sederhana. dashboard armada, platform data, aplikasi sektor publik.",
    "produk di mana satu label yang salah tempat bisa menghabiskan sore seseorang.",
    "sebagian besar kerjanya terjadi sebelum layar: duduk bersama orang yang lebih paham prosesnya daripada saya, lalu mencatatnya supaya handover tidak jadi project kedua.",
    "situs ini masih dikerjakan, seperti kebanyakan hal yang layak ditunjukkan.",
  ],
};

export const artifactCards: {
  kind: "screenshot" | "file" | "browser" | "checklist";
  caption: { en: string; id: string };
  rotation: number;
  position: { top?: string; bottom?: string; left?: string; right?: string };
  depth: number;
  image?: string;
}[] = [
  {
    kind: "screenshot",
    caption: { en: "fleet monitor", id: "fleet monitor" },
    rotation: -6,
    position: { top: "8%", left: "4%" },
    depth: 1.4,
    image: "/images/artifact-1.webp",
  },
  {
    kind: "file",
    caption: { en: "responsive spec — v3 · PDF", id: "spesifikasi responsif — v3 · PDF" },
    rotation: 4,
    position: { top: "14%", right: "6%" },
    depth: 0.9,
  },
  {
    kind: "browser",
    caption: { en: "Datahive — data lakehouse · datahive.id", id: "Datahive — data lakehouse · datahive.id" },
    rotation: -3,
    position: { top: "38%", left: "1%" },
    depth: 1.1,
  },
  {
    kind: "checklist",
    caption: { en: "handoff spec", id: "handoff spec" },
    rotation: 5,
    position: { bottom: "20%", right: "3%" },
    depth: 1.3,
  },
  {
    kind: "screenshot",
    caption: { en: "mobile module", id: "mobile module" },
    rotation: -4,
    position: { bottom: "12%", left: "8%" },
    depth: 0.8,
    image: "/images/artifact-8.webp",
  },
  {
    kind: "screenshot",
    caption: { en: "component sheet", id: "component sheet" },
    rotation: 3,
    position: { top: "4%", right: "26%" },
    depth: 1.0,
  },
  {
    kind: "file",
    caption: { en: "token sheet — v2 · PDF", id: "lembar token — v2 · PDF" },
    rotation: -5,
    position: { bottom: "6%", left: "30%" },
    depth: 0.7,
  },
  {
    kind: "browser",
    caption: { en: "ResponApp — respon.app", id: "ResponApp — respon.app" },
    rotation: 6,
    position: { bottom: "34%", right: "16%" },
    depth: 1.2,
  },
];
