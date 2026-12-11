import type { CvData } from "@/data/cv";

export const cvDataId: CvData = {
  profile: {
    fullName: "Tyo Sadira Zahir",
    initials: "TS",
    wordmark: "Tyo",
    nim: "4.31.23.3.22",
    course: "",
    location: "Semarang, Indonesia",
    timezoneLabel: "WIB (GMT+7)",
    availability: "Terbuka untuk Magang & Riset Lab",
    headlineStart: "Merancang Sistem",
    headlineHighlight: "Terhubung",
    headlineEnd: "yang Andal",
    bio: "Mahasiswa Teknik Telekomunikasi di Politeknik Negeri Semarang dengan pengalaman langsung membangun sistem pemantauan IoT, deployment edge pada Orange Pi 3 LTS, arsitektur jaringan MikroTik, serta otomasi agen AI.",
    photoUrl: "/images/profile.webp",
    photoAlt: "Foto potret Tyo Sadira Zahir",
    fannedCards: [
      {
        id: "card-routing",
        label: "Lab CCNA & VLAN",
        tag: "ROUTING",
        metricLabel: "OSPF, ACL & switching",
        diagram: "ospf",
        iconSrc: "/images/icons/cisco-lightmode.svg",
        iconAlt: "Logo jaringan Cisco",
        targetCategory: "Networking",
      },
      {
        id: "card-iot",
        label: "Monitor Kebakaran IoT",
        tag: "MONITORING",
        metricLabel: "React & Socket.IO edge",
        diagram: "snmp",
        iconSrc: "/images/icons/netdata-lightmode.svg",
        iconAlt: "Ikon pemantauan telemetri",
        targetCategory: "Apps & Systems",
      },
      {
        id: "card-cloud",
        label: "Home Server & AI",
        tag: "DEVOPS",
        metricLabel: "Bare-metal & agen MCP",
        diagram: "cloud",
        iconSrc: "/images/icons/cloudflared-lightmode.svg",
        iconAlt: "Ikon infrastruktur cloud dan edge",
        targetCategory: "AI & Automation",
      },
      {
        id: "card-mikrotik",
        label: "Home Lab MikroTik",
        tag: "JARINGAN",
        metricLabel: "LAN, WiFi & routing",
        diagram: "qos",
        iconSrc: "/images/icons/mikrotik-lightmode.svg",
        iconAlt: "Logo MikroTik RouterOS",
        targetCategory: "Networking",
      },
    ],
    socials: {
      github: "https://github.com/zennn-fkit",
      linkedin: "https://www.linkedin.com/in/tyo-sadira-zahir/",
      instagram: "https://www.instagram.com/tyo_sadira_zahir_/",
      email: "tyo.sadira78@gmail.com",
    },
  },

  about: {
    headingStart: "Rekayasawan yang Mengutamakan",
    headingHighlight: "Kejelasan",
    focusTiles: [
      {
        id: "tile-iot",
        title: "Embedded & IoT",
        caption: "Dasbor sensor waktu nyata pada Orange Pi 3 LTS & ESP32",
        code: "IOT / EDGE",
      },
      {
        id: "tile-network",
        title: "Arsitektur Jaringan",
        caption: "Routing MikroTik, VLAN, OSPF, dan konfigurasi LAN/WiFi",
        code: "VLAN / OSPF",
      },
      {
        id: "tile-ai",
        title: "DevOps & Agen AI",
        caption: "Home server bare-metal, MCP, webhook, dan bot Telegram",
        code: "SERVER / MCP",
      },
    ],
    paragraphs: [
      "Saya mahasiswa Sarjana Terapan (D-IV) Teknik Telekomunikasi di Politeknik Negeri Semarang dengan pengalaman praktis pada sistem pemantauan IoT, deployment edge tertanam, dan infrastruktur jaringan.",
      "Saat magang di PT. Technofood Sinergi Indonesia, saya membangun dasbor pemantauan proteksi kebakaran dan utilitas waktu nyata menggunakan React.js dan Socket.IO lalu menerapkannya dalam mode kiosk pada perangkat Orange Pi 3 LTS. Di luar perkuliahan, saya mengelola home server bare-metal dan jaringan MikroTik sambil mengembangkan alur kerja agen AI dan MCP.",
    ],
    pillars: [
      {
        label: "MINAT",
        title: "Telemetri IoT, Arsitektur Jaringan & Otomasi AI",
        description:
          "Mendalami integrasi sensor industri, switching dan routing MikroTik serta Cisco, server Linux bare-metal, dan alur kerja agen Model Context Protocol (MCP).",
      },
      {
        label: "KARAKTER",
        title: "Praktis, Terstruktur & Komunikatif",
        description:
          "Menelusuri gangguan selangkah demi selangkah dari perangkat keras dan pengkabelan fisik hingga layanan perangkat lunak, ditempa lewat pekerjaan dukungan TI lapangan dan layanan pelanggan.",
      },
      {
        label: "TUJUAN KARIER",
        title: "Engineer Sistem Telekomunikasi, Jaringan & IoT",
        description:
          "Berkontribusi pada proyek rekayasa telekomunikasi, infrastruktur jaringan, dan pemantauan IoT yang tetap andal dalam operasional harian.",
      },
    ],
  },

  education: [
    {
      id: "edu-university",
      institution: "Politeknik Negeri Semarang",
      degree: "Sarjana Terapan (D-IV) Teknik Telekomunikasi (S.Tr.T)",
      period: "2023 - Sekarang",
      location: "Semarang, Indonesia",
      gpaOrNote: "IPK: 3,39 / 4,00",
      coursework: [
        "Manajemen Jaringan Telekomunikasi",
        "Jaringan Komputer Lanjut",
        "Keamanan Siber",
        "Jaringan Komunikasi Serat Optik",
        "Telekomunikasi Nirkabel",
      ],
    },
    {
      id: "edu-highschool",
      institution: "SMK N 5 Semarang",
      degree: "Teknik Komputer dan Jaringan",
      period: "2020 - 2023",
      location: "Semarang, Indonesia",
      gpaOrNote: "Jalur Kejuruan",
      coursework: [
        "Konfigurasi LAN & WiFi",
        "Dasar Switching & Routing",
        "Troubleshooting PC & Perangkat Keras",
      ],
    },
  ],

  skills: [
    {
      id: "sk-mikrotik",
      name: "MikroTik RouterOS & Home Network",
      category: "Networking & Telecom",
      level: "Core",
      context:
        "Merancang dan mengoperasikan topologi jaringan fisik dengan routing MikroTik, segmentasi, serta pengelolaan LAN dan WiFi",
    },
    {
      id: "sk-routing",
      name: "Switching, Routing & ACLs (VLAN, OSPF)",
      category: "Networking & Telecom",
      level: "Core",
      context:
        "Mengonfigurasi VLAN, dynamic routing OSPF, pengalamatan IPv4/IPv6, dan aturan keamanan ACL dari materi CCNA",
    },
    {
      id: "sk-lan-wifi",
      name: "LAN, WiFi & Network Troubleshooting",
      category: "Networking & Telecom",
      level: "Core",
      context:
        "Menerapkan setup WiFi/LAN untuk kebutuhan hunian maupun komersial serta menangani gangguan konektivitas",
    },
    {
      id: "sk-telecom-core",
      name: "Fiber Optic, Wireless & Cyber Security",
      category: "Networking & Telecom",
      level: "Proficient",
      context:
        "Dasar akademik dan laboratorium dalam transmisi fiber optic, komunikasi wireless, dan konsep network security",
    },
    {
      id: "sk-iot",
      name: "Embedded Systems & IoT (ESP32, Orange Pi)",
      category: "DevOps, AI & Tools",
      level: "Core",
      context:
        "Menerapkan Orange Pi 3 LTS dalam kiosk mode serta mengintegrasikan sensor thermal, UV flame, SHT20, gas, smoke/heat, ultrasonic, dan kelistrikan",
    },
    {
      id: "sk-web-realtime",
      name: "React.js, Tailwind CSS & Socket.IO",
      category: "DevOps, AI & Tools",
      level: "Core",
      context:
        "Membangun dashboard monitoring WebSocket dan REST API real-time dengan threshold alert, filter log, serta ekspor CSV/PDF",
    },
    {
      id: "sk-devops-homeserver",
      name: "DevOps & Bare-Metal Home Server",
      category: "DevOps, AI & Tools",
      level: "Core",
      context:
        "Mengoperasikan physical server di rumah untuk layanan self-hosted, administrasi Linux, dan eksperimen jaringan",
    },
    {
      id: "sk-ai-mcp",
      name: "Autonomous AI Agents, MCP & Webhooks",
      category: "DevOps, AI & Tools",
      level: "Proficient",
      context:
        "Mengorkestrasi AI agent (Hermes, Orca), Model Context Protocol (MCP), LLM API, bot Telegram, dan ekstraksi data otomatis",
    },
    {
      id: "sk-itsupport",
      name: "Hardware Repair, OS Setup & Testing",
      category: "DevOps, AI & Tools",
      level: "Core",
      context:
        "Memperbaiki hardware PC, laptop, dan printer, melakukan instalasi OS, serta menjalankan uji validasi fungsional",
    },
    {
      id: "sk-docs",
      name: "Technical & Project Documentation",
      category: "Non-Technical",
      level: "Core",
      context:
        "Menulis catatan deployment terstruktur, catatan topologi, dan dokumentasi engineering",
    },
    {
      id: "sk-troubleshooting",
      name: "Systematic Fault Isolation",
      category: "Non-Technical",
      level: "Core",
      context:
        "Melacak sumber masalah lapis demi lapis dari hardware dan cabling fisik hingga software service",
    },
    {
      id: "sk-communication",
      name: "Client Communication & Service Ops",
      category: "Non-Technical",
      level: "Proficient",
      context:
        "Menjelaskan kendala teknis secara jelas kepada klien serta menjaga layanan yang cepat dan akurat saat jam sibuk",
    },
  ],

  experience: [
    {
      id: "exp-technofood",
      role: "Embedded & IoT Engineer (Magang)",
      organization: "PT. Technofood Sinergi Indonesia",
      type: "Internship",
      period: "Maret 2026 - Agustus 2026",
      location: "Semarang",
      summary:
        "Mengembangkan dasbor pemantauan proteksi kebakaran dan utilitas IoT waktu nyata untuk Kawasan Industri Kendal (KIK) dan menerapkannya pada perangkat edge Orange Pi 3 LTS.",
      highlights: [
        "Mengembangkan dasbor pemantauan proteksi kebakaran dan utilitas IoT waktu nyata untuk Kawasan Industri Kendal (KIK) menggunakan React.js, Tailwind CSS, REST API, dan Socket.IO.",
        "Membangun 6 tampilan pemantauan modular (Overview, Distribution Panel, Building, Hydrant, Smart Gas, History) yang memvisualisasikan sensor kelistrikan, kamera termal, nyala api UV, suhu/kelembapan SHT20, karbon/gas, asap/panas, dan ketinggian air.",
        "Menerapkan notifikasi peringatan kebakaran otomatis berbasis ambang batas, filter log sensor historis menurut node dan rentang waktu, serta ekspor data CSV/PDF.",
        "Mengonfigurasi dan menerapkan dasbor web dalam mode kiosk pada perangkat edge Orange Pi 3 LTS serta memvalidasi pembaruan waktu nyata lewat uji fungsional.",
      ],
    },
    {
      id: "exp-bakmi",
      role: "Barista & Kasir",
      organization: "Bakmi Tantjap",
      type: "Work",
      period: "Desember 2025 - Agustus 2026",
      location: "Semarang",
      summary:
        "Menangani peracikan minuman, pelayanan pelanggan, dan operasional kasir tunai maupun digital saat jam operasional padat.",
      highlights: [
        "Menyiapkan dan menyajikan beragam minuman sesuai resep standar dengan menjaga konsistensi rasa dan penyajian.",
        "Memberikan pelayanan pelanggan yang responsif melalui pencatatan pesanan akurat, penjelasan menu, serta pengoperasian kasir untuk pembayaran tunai dan digital.",
        "Mengelola rekonsiliasi transaksi harian, kesiapan stok, dan kebersihan area bar agar operasional tetap lancar pada jam sibuk.",
      ],
    },
    {
      id: "exp-encycoffedia",
      role: "Barista & Spesialis Minuman",
      organization: "Encycoffedia",
      type: "Work",
      period: "Januari 2024 - Juli 2024",
      location: "Semarang",
      summary:
        "Menjalankan resep seduh kopi manual dengan ketelitian pada konsistensi rasa serta komunikasi pelanggan yang ramah.",
      highlights: [
        "Menyusun dan mengeksekusi resep seduh kopi khusus untuk metode manual brew dengan perhatian tinggi pada detail dan konsistensi.",
        "Menjaga komunikasi profesional dengan pelanggan yang beragam serta menerapkan pemecahan masalah sistematis demi menjaga kualitas produk dan kepuasan pelanggan.",
      ],
    },
    {
      id: "exp-dharma",
      role: "Teknisi - Dukungan Jaringan & Perangkat Keras",
      organization: "Dharma Computer",
      type: "Work",
      period: "Januari 2022 - Juni 2022",
      location: "Semarang",
      summary:
        "Menangani troubleshooting perangkat keras klien, instalasi sistem operasi, dan konfigurasi jaringan WiFi/LAN untuk rumah maupun usaha.",
      highlights: [
        "Melakukan troubleshooting menyeluruh pada perangkat keras laptop, PC, dan printer untuk menyelesaikan kendala teknis secara efisien.",
        "Mengonfigurasi jaringan WiFi dan LAN untuk klien rumahan maupun komersial agar konektivitas dan performa tetap optimal.",
        "Menginstal sistem operasi dan perangkat lunak pada berbagai perangkat serta menerjemahkan kendala teknis menjadi penjelasan yang mudah dipahami pelanggan.",
      ],
    },
  ],

  projects: [
    {
      id: "proj-kik-fire-iot",
      title: "Dasbor Pemantauan Proteksi Kebakaran & Utilitas IoT (KIK)",
      category: "Apps & Systems",
      year: "2026",
      diagram: "snmp",
      imageUrl: "/images/kik-dashboard.webp",
      imageAlt:
        "Dasbor Pemantauan Proteksi Kebakaran dan Utilitas IoT untuk Kawasan Industri Kendal (KIK)",
      summary:
        "Dasbor web pemantauan IoT industri waktu nyata yang dibangun untuk Kawasan Industri Kendal (KIK) dan dijalankan dalam mode kiosk pada Orange Pi 3 LTS.",
      problem:
        "Pemantauan fasilitas membutuhkan visibilitas waktu nyata yang terpadu untuk panel listrik, hidran, smart gas, dan peringatan kebakaran multi-sensor dalam satu antarmuka operasional.",
      architecture:
        "Membangun 6 tampilan modular (Overview, Distribution Panel, Building, Hydrant, Smart Gas, History) dengan React.js dan Tailwind CSS yang terhubung ke REST API serta aliran data Socket.IO untuk kamera termal, sensor api UV, SHT20, gas, asap/panas, kelistrikan, dan level air pada Orange Pi 3 LTS mode kiosk.",
      outcome:
        "Menghasilkan notifikasi peringatan kebakaran otomatis berbasis ambang batas, filter log berdasarkan node dan rentang waktu, serta ekspor data CSV/PDF yang teruji secara fungsional.",
      stack: ["React.js", "Socket.IO", "Orange Pi 3 LTS", "Tailwind CSS"],
      repoUrl: "",
      demoUrl: "",
    },
    {
      id: "proj-homelab-mikrotik",
      title: "Home Server Bare-Metal & Lab Jaringan MikroTik",
      category: "Networking",
      year: "2025",
      diagram: "ospf",
      imageUrl: "/images/network_architecture.gif",
      imageAlt:
        "Diagram Arsitektur Jaringan MikroTik RouterOS untuk Home Server Bare-Metal & Lab Jaringan MikroTik",
      summary:
        "Infrastruktur server fisik pribadi dan arsitektur jaringan MikroTik RouterOS untuk eksperimen routing serta layanan self-hosted.",
      problem:
        "Simulator perangkat lunak saja tidak mampu merepresentasikan pengkabelan fisik, batas sumber daya perangkat keras, maupun perilaku routing layanan lokal secara persisten.",
      architecture:
        "Menggabungkan home server bare-metal fisik berbasis Linux dengan gateway MikroTik RouterOS yang dikonfigurasi untuk segmentasi LAN/WiFi terstruktur, pengalamatan IPv4, dan pengendalian lalu lintas jaringan.",
      outcome:
        "Menyediakan lingkungan lokal yang selalu aktif untuk menguji topologi jaringan, administrasi server, dan deployment infrastruktur.",
      stack: ["MikroTik RouterOS", "Linux Server", "LAN & WiFi", "IPv4/IPv6"],
      repoUrl: "",
      demoUrl: "",
    },
    {
      id: "proj-ai-mcp-orchestration",
      title: "Agen AI Otonom & Orkestrasi Alur Kerja MCP",
      category: "AI & Automation",
      year: "2026",
      diagram: "cloud",
      imageUrl: "/images/hermes-agent.webp",
      imageAlt:
        "Agen AI Otonom dan Orkestrasi Alur Kerja MCP dengan Hermes Agent",
      summary:
        "Pipeline agen otomatis yang memadukan alur kerja Hermes dan Orca, Model Context Protocol (MCP), API LLM, webhook, serta bot Telegram.",
      problem:
        "Ekstraksi data multi-langkah dan pengecekan operasional berulang di berbagai endpoint web maupun aplikasi chat menjadi lambat bila dijalankan secara manual.",
      architecture:
        "Menghubungkan alur kerja agen AI otonom dengan antarmuka tool MCP, listener webhook, pemanggilan API LLM, rutinitas ekstraksi data otomatis, serta integrasi Bot Telegram.",
      outcome:
        "Memungkinkan ekstraksi data terstruktur dan otomasi agen berbasis perintah yang dipicu melalui webhook dan Telegram.",
      stack: ["MCP", "LLM API", "Webhooks", "Telegram Bot"],
      repoUrl: "",
      demoUrl: "",
    },
    {
      id: "proj-zencoc",
      title: "ZenCOC - Sistem Pemantauan Clash of Clans",
      category: "Apps & Systems",
      year: "2026",
      diagram: "snmp",
      imageUrl: "/images/zencoc.webp",
      imageAlt:
        "Antarmuka dasbor Sistem Pemantauan Clash of Clans ZenCOC",
      summary:
        "Backend Rust otonom dan thin client Tauri 2 untuk pemantauan klan, war, CWL, donasi, dan progres Clash of Clans secara waktu nyata, dilengkapi pelacakan builder semi-realtime lewat ekspor JSON village.",
      problem:
        "API resmi Clash of Clans hanya menyediakan snapshot kondisi saat ini dan riwayat war terbatas, sehingga pemimpin klan kesulitan melacak tren historis, peringatan serangan terlewat, maupun metrik rotasi objektif.",
      architecture:
        "Membangun backend Rust independen (Tokio, Axum REST API, sqlx + SQLite WAL) yang melakukan polling API CoC dengan pembatasan laju, membandingkan snapshot untuk mendeteksi event, menghitung skor performa 0-100, dan mengirim peringatan Telegram/ntfy ke thin client Svelte 5 + Tauri 2 di Windows dan Android.",
      outcome:
        "Memantau aktivitas klan, war/CWL, raid weekend, donasi, dan progres upgrade secara waktu nyata, dengan pelacakan builder semi-realtime lewat ekspor JSON village.",
      stack: ["Rust", "Tauri 2", "Svelte 5", "Axum", "SQLite", "Telegram Bot"],
      repoUrl: "",
      demoUrl: "",
    },
    {
      id: "proj-ui-reference-vault",
      title: "UI Reference Vault - Sistem Konteks & Desain UI/UX AI",
      category: "AI & Automation",
      year: "2026",
      diagram: "web",
      imageUrl: "/images/ui-reference.webp",
      imageAlt:
        "Galeri Obsidian UI Reference Vault dan sistem Progressive Disclosure untuk UI/UX AI",
      summary:
        "Basis pengetahuan UI/UX berbasis Progressive Disclosure dan skill agen global untuk mengarahkan agen coding AI menghasilkan antarmuka yang konsisten tanpa membebani context window.",
      problem:
        "Menumpuk puluhan referensi UI ke dalam satu file DESIGN.md berukuran besar memicu pembengkakan context window dan pengenceran gaya, sehingga antarmuka yang dihasilkan agen menjadi generik.",
      architecture:
        "Merancang arsitektur Library + Index 3 lapis: Layer 1 Router (skill global ui-reference-vault), Layer 2 Master Index ringan (INDEX.md dengan taksonomi YAML terstruktur), dan Layer 3 Deep Dive (spesifikasi markdown 01-References/ + tangkapan layar 03-Attachments/), dipadukan dengan Obsidian UI-Gallery.base dan ingesti inbox massal.",
      outcome:
        "Mengkurasi 27+ referensi UI terstruktur, moodboard, dan skema metadata agar agen AI hanya mengambil 2-3 referensi paling relevan per tugas untuk mengekstrak design token, ritme jarak, dan pola komponen.",
      stack: ["Agent Skills", "Obsidian", "YAML Schema", "Design Tokens"],
      repoUrl: "",
      demoUrl: "",
    },
  ],

  certificates: [
    {
      id: "cert-ccna-ensa",
      title: "CCNA: Enterprise Networking, Security, and Automation",
      issuer: "Cisco Networking Academy",
      year: "Terverifikasi",
      credentialId: "",
      focus:
        "Routing OSPF, konsep WAN, keamanan jaringan, ACL, dan dasar otomasi jaringan.",
      verifyUrl: "",
    },
    {
      id: "cert-ccna-srwe",
      title: "CCNA: Switching, Routing, and Wireless Essentials",
      issuer: "Cisco Networking Academy",
      year: "Terverifikasi",
      credentialId: "",
      focus:
        "VLAN, routing, serta konfigurasi dan troubleshooting nirkabel dasar.",
      verifyUrl: "",
    },
    {
      id: "cert-ccna-itn",
      title: "CCNA: Introduction to Networks",
      issuer: "Cisco Networking Academy",
      year: "Terverifikasi",
      credentialId: "",
      focus:
        "Konsep inti arsitektur jaringan, konfigurasi LAN kecil, dan pengalamatan IPv4/IPv6.",
      verifyUrl: "",
    },
    {
      id: "cert-it-essentials",
      title: "IT Essentials",
      issuer: "Cisco Networking Academy",
      year: "Terverifikasi",
      credentialId: "",
      focus:
        "Dasar perangkat keras PC, sistem operasi, troubleshooting dasar, dan pengantar jaringan.",
      verifyUrl: "",
    },
  ],

  contact: {
    email: "tyo.sadira78@gmail.com",
    githubHandle: "zennn-fkit",
    githubUrl: "https://github.com/zennn-fkit",
    linkedinHandle: "in/tyo-sadira-zahir",
    linkedinUrl: "https://www.linkedin.com/in/tyo-sadira-zahir/",
    cityOnly: "Kota Semarang, Indonesia",
    privacyNote:
      "Catatan keamanan publik: Hanya email dan lokasi tingkat kota yang ditampilkan di sini. Nomor telepon, alamat jalan rumah, dan nomor identitas pribadi tidak dipublikasikan.",
  },
};
