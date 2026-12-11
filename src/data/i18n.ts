import type { Locale } from "@/components/LanguageProvider";
import type { ProjectCategory, SkillCategory, SkillItem } from "@/data/cv";

export interface UiDictionary {
  skipToMain: string;
  nav: {
    ariaLabel: string;
    sectionPrefix: string;
    menu: string;
    close: string;
    navigate: string;
    openMenuAria: string;
    closeMenuAria: string;
    items: {
      profile: string;
      skills: string;
      experience: string;
      projects: string;
      contact: string;
    };
  };
  header: {
    switchToLight: string;
    switchToDark: string;
    lightLabel: string;
    darkLabel: string;
    languageGroupAria: string;
    switchToEn: string;
    switchToId: string;
  };
  hero: {
    inspectProjects: string;
    downloadCv: string;
    githubAria: string;
    linkedinAria: string;
    instagramAria: string;
    emailAria: string;
    filterProjectsAria: (label: string, metric: string, category: string) => string;
    photoPlaceholder: string;
  };
  education: {
    heading: string;
    subtitle: string;
  };
  skills: {
    heading: string;
    filterAria: string;
    allLabel: string;
    skillsCount: (count: number) => string;
    categoryLabels: Record<SkillCategory, string>;
    levelLabels: Record<SkillItem["level"], string>;
  };
  experience: {
    heading: string;
    subtitle: string;
    expandAll: string;
    collapseAll: string;
    typeLabels: Record<
      "Internship" | "Work" | "Organization" | "Committee" | "Lab & Work",
      string
    >;
  };
  projects: {
    heading: string;
    subtitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    filterAria: string;
    allLabel: string;
    categoryLabels: Record<ProjectCategory, string>;
    countLabel: (count: number) => string;
    scrollLeftAria: string;
    scrollRightAria: string;
    emptyTitle: string;
    emptyDescription: (query: string, category: string) => string;
    resetFilters: string;
    listAria: string;
    inspectArchitecture: string;
    inspectAriaSuffix: string;
  };
  projectModal: {
    closeAria: string;
    problemLabel: string;
    architectureLabel: string;
    outcomeLabel: string;
    viewRepo: string;
    repoPending: string;
    liveDemo: string;
  };
  certificates: {
    heading: string;
    subtitle: string;
    verifyCredential: string;
    verificationPending: string;
  };
  contact: {
    heading: string;
    intro: string;
    directEmail: string;
    copied: string;
    copyEmail: string;
    emailPending: string;
    openMailApp: string;
    pending: string;
    copyEmailFeedback: string;
    copyMessageFeedback: string;
    copyFailed: string;
    nameError: string;
    emailError: string;
    messageError: string;
    preparedTitle: string;
    preparedDescription: (name: string) => string;
    sendViaEmail: string;
    copiedMessage: string;
    copyMessage: string;
    edit: string;
    clear: string;
    yourName: string;
    yourNamePlaceholder: string;
    emailAddress: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    prepareButton: string;
    staticNote: string;
    subjectPrefix: string;
    visitorFallback: string;
    fromPrefix: string;
  };
  footer: {
    backToTop: string;
  };
}

export const uiDictionary: Record<Locale, UiDictionary> = {
  en: {
    skipToMain: "Skip to main content",
    nav: {
      ariaLabel: "Primary sections",
      sectionPrefix: "Section:",
      menu: "Menu",
      close: "Close",
      navigate: "Navigate",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
      items: {
        profile: "Profile",
        skills: "Skills",
        experience: "Experience",
        projects: "Projects",
        contact: "Contact",
      },
    },
    header: {
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      lightLabel: "Light",
      darkLabel: "Dark",
      languageGroupAria: "Select language",
      switchToEn: "Switch language to English",
      switchToId: "Ubah bahasa ke Indonesia",
    },
    hero: {
      inspectProjects: "Inspect Projects",
      downloadCv: "Download ATS CV",
      githubAria: "GitHub profile",
      linkedinAria: "LinkedIn profile",
      instagramAria: "Instagram profile",
      emailAria: "Send email",
      filterProjectsAria: (label, metric, category) =>
        `${label}: ${metric}. Filter Projects by ${category}`,
      photoPlaceholder: "[YOUR PHOTO]",
    },
    education: {
      heading: "Academic Foundation",
      subtitle:
        "Structured coursework and laboratory grounding in telecommunication systems and network infrastructure.",
    },
    skills: {
      heading: "Technical & Core Capabilities",
      filterAria: "Filter skills by category",
      allLabel: "All",
      skillsCount: (count) => `${count} ${count === 1 ? "skill" : "skills"}`,
      categoryLabels: {
        "Networking & Telecom": "Networking & Telecom",
        "DevOps, AI & Tools": "DevOps, AI & Tools",
        "Non-Technical": "Non-Technical",
      },
      levelLabels: {
        Core: "Core",
        Proficient: "Proficient",
        Familiar: "Familiar",
      },
    },
    experience: {
      heading: "Work & Field Experience",
      subtitle:
        "Embedded IoT internship, technical hardware support, and customer-facing service roles.",
      expandAll: "Expand all",
      collapseAll: "Collapse all",
      typeLabels: {
        Internship: "Internship",
        Work: "Work",
        Organization: "Organization",
        Committee: "Committee",
        "Lab & Work": "Lab & Work",
      },
    },
    projects: {
      heading: "A Glimpse of My Craft",
      subtitle:
        "Selected IoT monitoring systems, home-lab infrastructure, and AI automation builds. Select any card for architecture notes.",
      searchLabel: "Search projects by title or technology",
      searchPlaceholder: "Search React, MikroTik, ESP32, MCP...",
      filterAria: "Filter projects by category",
      allLabel: "All",
      categoryLabels: {
        Networking: "Networking",
        "AI & Automation": "AI & Automation",
        "Apps & Systems": "Apps & Systems",
      },
      countLabel: (count) => `${count} ${count === 1 ? "project" : "projects"}`,
      scrollLeftAria: "Scroll projects left",
      scrollRightAria: "Scroll projects right",
      emptyTitle: "No matching projects found",
      emptyDescription: (query, category) =>
        `No entries match "${query}" in the ${category} category.`,
      resetFilters: "Reset filters",
      listAria: "Projects horizontal list",
      inspectArchitecture: "Inspect Architecture",
      inspectAriaSuffix: " - Inspect architecture details",
    },
    projectModal: {
      closeAria: "Close project details",
      problemLabel: "PROBLEM STATEMENT",
      architectureLabel: "ARCHITECTURE & IMPLEMENTATION",
      outcomeLabel: "VERIFIED OUTCOME",
      viewRepo: "View Repository",
      repoPending: "Repository available on request",
      liveDemo: "Live Demo",
    },
    certificates: {
      heading: "Credentials & Training",
      subtitle:
        "Completed technical coursework, routing labs, and infrastructure training.",
      verifyCredential: "Verify Credential",
      verificationPending: "Verification link pending",
    },
    contact: {
      heading: "Let's Work Together",
      intro:
        "Open to telecommunication, network, embedded IoT, and DevOps internships, laboratory collaborations, and infrastructure projects.",
      directEmail: "DIRECT EMAIL",
      copied: "Copied",
      copyEmail: "Copy Email",
      emailPending: "Email setup pending",
      openMailApp: "Open Mail App",
      pending: "Pending",
      copyEmailFeedback: "Email address copied to clipboard.",
      copyMessageFeedback: "Formatted message copied to clipboard.",
      copyFailed: "Copy failed. Please select and copy the text manually.",
      nameError: "Please enter your name (at least 2 characters).",
      emailError: "Please enter a valid email address.",
      messageError: "Please enter a short message (at least 10 characters).",
      preparedTitle: "Message Prepared",
      preparedDescription: (name) =>
        `Thank you, ${name}. Because this static site has no backend server, dispatch your message through your email app or copy the formatted text below to paste into webmail.`,
      sendViaEmail: "Send via Email Client",
      copiedMessage: "Copied Message",
      copyMessage: "Copy Message",
      edit: "Edit",
      clear: "Clear",
      yourName: "Your Name",
      yourNamePlaceholder: "Your name",
      emailAddress: "Email Address",
      emailPlaceholder: "name@domain.com",
      messageLabel: "Message",
      messagePlaceholder:
        "Share details about an internship, network lab collaboration, or project inquiry...",
      prepareButton: "Prepare Message",
      staticNote:
        "Prepares a formatted email draft to copy or open in your mail app (static site, no backend).",
      subjectPrefix: "Portfolio Inquiry from",
      visitorFallback: "Visitor",
      fromPrefix: "From",
    },
    footer: {
      backToTop: "Back to top",
    },
  },
  id: {
    skipToMain: "Langsung ke konten utama",
    nav: {
      ariaLabel: "Bagian utama",
      sectionPrefix: "Bagian:",
      menu: "Menu",
      close: "Tutup",
      navigate: "Navigasi",
      openMenuAria: "Buka menu navigasi",
      closeMenuAria: "Tutup menu navigasi",
      items: {
        profile: "Profil",
        skills: "Keahlian",
        experience: "Pengalaman",
        projects: "Proyek",
        contact: "Kontak",
      },
    },
    header: {
      switchToLight: "Ubah ke mode terang",
      switchToDark: "Ubah ke mode gelap",
      lightLabel: "Terang",
      darkLabel: "Gelap",
      languageGroupAria: "Pilih bahasa",
      switchToEn: "Ubah bahasa ke Inggris",
      switchToId: "Ubah bahasa ke Indonesia",
    },
    hero: {
      inspectProjects: "Lihat Proyek",
      downloadCv: "Unduh CV ATS",
      githubAria: "Profil GitHub",
      linkedinAria: "Profil LinkedIn",
      instagramAria: "Profil Instagram",
      emailAria: "Kirim email",
      filterProjectsAria: (label, metric, category) =>
        `${label}: ${metric}. Saring proyek kategori ${category}`,
      photoPlaceholder: "[FOTO ANDA]",
    },
    education: {
      heading: "Fondasi Akademik",
      subtitle:
        "Mata kuliah terstruktur dan praktik laboratorium pada sistem telekomunikasi serta infrastruktur jaringan.",
    },
    skills: {
      heading: "Keahlian Teknis & Inti",
      filterAria: "Saring keahlian berdasarkan kategori",
      allLabel: "Semua",
      skillsCount: (count) => `${count} keahlian`,
      categoryLabels: {
        "Networking & Telecom": "Networking & Telecom",
        "DevOps, AI & Tools": "DevOps, AI & Tools",
        "Non-Technical": "Non-Technical",
      },
      levelLabels: {
        Core: "Core",
        Proficient: "Proficient",
        Familiar: "Familiar",
      },
    },
    experience: {
      heading: "Pengalaman Kerja & Lapangan",
      subtitle:
        "Magang IoT tertanam, dukungan teknis perangkat keras, dan layanan pelanggan.",
      expandAll: "Buka semua",
      collapseAll: "Tutup semua",
      typeLabels: {
        Internship: "Magang",
        Work: "Kerja",
        Organization: "Organisasi",
        Committee: "Kepanitiaan",
        "Lab & Work": "Lab & Kerja",
      },
    },
    projects: {
      heading: "Cuplikan Karya",
      subtitle:
        "Pilihan sistem pemantauan IoT, infrastruktur home-lab, dan otomasi AI. Pilih kartu untuk melihat catatan arsitektur.",
      searchLabel: "Cari proyek berdasarkan judul atau teknologi",
      searchPlaceholder: "Cari React, MikroTik, ESP32, MCP...",
      filterAria: "Saring proyek berdasarkan kategori",
      allLabel: "Semua",
      categoryLabels: {
        Networking: "Jaringan",
        "AI & Automation": "AI & Otomasi",
        "Apps & Systems": "Aplikasi & Sistem",
      },
      countLabel: (count) => `${count} proyek`,
      scrollLeftAria: "Geser proyek ke kiri",
      scrollRightAria: "Geser proyek ke kanan",
      emptyTitle: "Proyek yang cocok tidak ditemukan",
      emptyDescription: (query, category) =>
        `Tidak ada entri yang cocok dengan "${query}" pada kategori ${category}.`,
      resetFilters: "Atur ulang filter",
      listAria: "Daftar proyek horizontal",
      inspectArchitecture: "Lihat Arsitektur",
      inspectAriaSuffix: " - Lihat detail arsitektur",
    },
    projectModal: {
      closeAria: "Tutup detail proyek",
      problemLabel: "LATAR BELAKANG MASALAH",
      architectureLabel: "ARSITEKTUR & IMPLEMENTASI",
      outcomeLabel: "HASIL TERVERIFIKASI",
      viewRepo: "Lihat Repositori",
      repoPending: "Repositori tersedia berdasarkan permintaan",
      liveDemo: "Demo Langsung",
    },
    certificates: {
      heading: "Sertifikasi & Pelatihan",
      subtitle:
        "Pelatihan teknis, laboratorium routing, dan kursus infrastruktur yang telah diselesaikan.",
      verifyCredential: "Verifikasi Kredensial",
      verificationPending: "Tautan verifikasi menyusul",
    },
    contact: {
      heading: "Mari Bekerja Sama",
      intro:
        "Terbuka untuk kesempatan magang telekomunikasi, jaringan, IoT tertanam, dan DevOps, kolaborasi laboratorium, serta proyek infrastruktur.",
      directEmail: "EMAIL LANGSUNG",
      copied: "Tersalin",
      copyEmail: "Salin Email",
      emailPending: "Pengaturan email menyusul",
      openMailApp: "Buka Aplikasi Email",
      pending: "Menyusul",
      copyEmailFeedback: "Alamat email disalin ke papan klip.",
      copyMessageFeedback: "Format pesan disalin ke papan klip.",
      copyFailed: "Gagal menyalin. Silakan pilih dan salin teks secara manual.",
      nameError: "Masukkan nama Anda (minimal 2 karakter).",
      emailError: "Masukkan alamat email yang valid.",
      messageError: "Masukkan pesan singkat (minimal 10 karakter).",
      preparedTitle: "Pesan Siap Dikirim",
      preparedDescription: (name) =>
        `Terima kasih, ${name}. Karena situs statis ini tidak memakai server backend, kirim pesan melalui aplikasi email Anda atau salin teks di bawah untuk ditempel ke webmail.`,
      sendViaEmail: "Kirim lewat Aplikasi Email",
      copiedMessage: "Pesan Tersalin",
      copyMessage: "Salin Pesan",
      edit: "Ubah",
      clear: "Hapus",
      yourName: "Nama Anda",
      yourNamePlaceholder: "Nama Anda",
      emailAddress: "Alamat Email",
      emailPlaceholder: "nama@domain.com",
      messageLabel: "Pesan",
      messagePlaceholder:
        "Ceritakan kebutuhan magang, kolaborasi lab jaringan, atau pertanyaan proyek...",
      prepareButton: "Siapkan Pesan",
      staticNote:
        "Menyiapkan draf email terformat untuk disalin atau dibuka di aplikasi email Anda (situs statis, tanpa backend).",
      subjectPrefix: "Pertanyaan Portofolio dari",
      visitorFallback: "Pengunjung",
      fromPrefix: "Dari",
    },
    footer: {
      backToTop: "Kembali ke atas",
    },
  },
};
