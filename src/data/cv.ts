import type { DiagramKind } from "@/components/NetworkDiagrams";

export function isPlaceholderUrl(url: string): boolean {
  if (!url || !url.trim()) return true;
  return (
    url.includes("your-username") ||
    url.includes("example.com") ||
    url === "#"
  );
}

export interface FannedCardItem {
  id: string;
  label: string;
  tag: string;
  metricLabel: string;
  diagram: DiagramKind;
  iconSrc: string;
  iconAlt: string;
  targetCategory: ProjectCategory;
}

export interface ProfileData {
  fullName: string;
  initials: string;
  wordmark: string;
  nim: string;
  course: string;
  location: string;
  timezoneLabel: string;
  availability: string;
  headlineStart: string;
  headlineHighlight: string;
  headlineEnd: string;
  bio: string;
  photoUrl: string;
  photoAlt: string;
  fannedCards: FannedCardItem[];
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
    email: string;
  };
}

export interface AboutFocusTile {
  id: string;
  title: string;
  caption: string;
  code: string;
}

export interface AboutData {
  headingStart: string;
  headingHighlight: string;
  focusTiles: AboutFocusTile[];
  paragraphs: string[];
  pillars: {
    label: string;
    title: string;
    description: string;
  }[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  gpaOrNote: string;
  coursework: string[];
}

export type SkillCategory =
  | "Networking & Telecom"
  | "DevOps, AI & Tools"
  | "Non-Technical";

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: "Core" | "Proficient" | "Familiar";
  context: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: "Internship" | "Work" | "Organization" | "Committee" | "Lab & Work";
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export type ProjectCategory =
  | "Networking"
  | "AI & Automation"
  | "Apps & Systems";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  diagram: DiagramKind;
  imageUrl?: string;
  imageAlt?: string;
  summary: string;
  problem: string;
  architecture: string;
  outcome: string;
  stack: string[];
  repoUrl: string;
  demoUrl: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialId: string;
  focus: string;
  verifyUrl: string;
}

export interface ContactData {
  email: string;
  githubHandle: string;
  githubUrl: string;
  linkedinHandle: string;
  linkedinUrl: string;
  cityOnly: string;
  privacyNote: string;
}

export interface CvData {
  profile: ProfileData;
  about: AboutData;
  education: EducationItem[];
  skills: SkillItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  contact: ContactData;
}

export const cvData: CvData = {
  profile: {
    fullName: "Tyo Sadira Zahir",
    initials: "TS",
    wordmark: "Tyo",
    nim: "4.31.23.3.22",
    course: "",
    location: "Semarang, Indonesia",
    timezoneLabel: "WIB (GMT+7)",
    availability: "Available for Internships & Labs",
    headlineStart: "Engineering",
    headlineHighlight: "Connected",
    headlineEnd: "Systems",
    bio: "Telecommunications engineering student at Politeknik Negeri Semarang with hands-on experience in IoT monitoring systems, embedded edge deployment on Orange Pi 3 LTS, MikroTik network architecture, and AI agent automation.",
    photoUrl: "/images/profile.webp",
    photoAlt: "Portrait of Tyo Sadira Zahir",
    fannedCards: [
      {
        id: "card-routing",
        label: "CCNA & VLAN Lab",
        tag: "ROUTING",
        metricLabel: "OSPF, ACLs & switching",
        diagram: "ospf",
        iconSrc: "/images/icons/cisco-lightmode.svg",
        iconAlt: "Cisco networking logo",
        targetCategory: "Networking",
      },
      {
        id: "card-iot",
        label: "IoT Fire Monitor",
        tag: "MONITORING",
        metricLabel: "React & Socket.IO edge",
        diagram: "snmp",
        iconSrc: "/images/icons/netdata-lightmode.svg",
        iconAlt: "Telemetry monitoring icon",
        targetCategory: "Apps & Systems",
      },
      {
        id: "card-cloud",
        label: "Home Server & AI",
        tag: "DEVOPS",
        metricLabel: "Bare-metal & MCP agents",
        diagram: "cloud",
        iconSrc: "/images/icons/cloudflared-lightmode.svg",
        iconAlt: "Cloud and edge infrastructure icon",
        targetCategory: "AI & Automation",
      },
      {
        id: "card-mikrotik",
        label: "MikroTik Home Lab",
        tag: "NETWORK",
        metricLabel: "LAN, WiFi & routing",
        diagram: "qos",
        iconSrc: "/images/icons/mikrotik-lightmode.svg",
        iconAlt: "MikroTik RouterOS logo",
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
    headingStart: "An Engineer Who Cares About",
    headingHighlight: "Clarity",
    focusTiles: [
      {
        id: "tile-iot",
        title: "Embedded & IoT",
        caption: "Real-time sensor dashboards on Orange Pi 3 LTS & ESP32",
        code: "IOT / EDGE",
      },
      {
        id: "tile-network",
        title: "Network Architecture",
        caption: "MikroTik routing, VLAN, OSPF, and LAN/WiFi setups",
        code: "VLAN / OSPF",
      },
      {
        id: "tile-ai",
        title: "DevOps & AI Agents",
        caption: "Bare-metal home server, MCP, webhooks, and Telegram bots",
        code: "SERVER / MCP",
      },
    ],
    paragraphs: [
      "I am an Applied Bachelor (D-IV) student in Telecommunication Engineering at Politeknik Negeri Semarang with practical experience across IoT monitoring systems, embedded edge deployment, and network infrastructure.",
      "During my internship at PT. Technofood Sinergi Indonesia, I built a real-time fire protection and utility monitoring dashboard in React.js and Socket.IO and deployed it in kiosk mode on Orange Pi 3 LTS hardware. Outside coursework, I operate a bare-metal home server and MikroTik network setup while building autonomous AI agent and MCP workflows.",
    ],
    pillars: [
      {
        label: "INTERESTS",
        title: "IoT Telemetry, Network Architecture & AI Automation",
        description:
          "Exploring industrial sensor integration, MikroTik and Cisco switching/routing, bare-metal Linux servers, and Model Context Protocol (MCP) agent workflows.",
      },
      {
        label: "CHARACTER",
        title: "Hands-On, Methodical & Clear Communicator",
        description:
          "Diagnosing issues step by step from hardware and physical cabling up to software services, shaped by IT support fieldwork and customer-facing service roles.",
      },
      {
        label: "CAREER GOAL",
        title: "Telecom, Network & IoT Systems Engineer",
        description:
          "Contributing to real-world telecommunications, network infrastructure, and IoT monitoring engineering projects that stay dependable under daily operation.",
      },
    ],
  },

  education: [
    {
      id: "edu-university",
      institution: "Politeknik Negeri Semarang",
      degree: "Applied Bachelor (D-IV) of Telecommunication Engineering (S.Tr.T)",
      period: "2023 - Present",
      location: "Semarang, Indonesia",
      gpaOrNote: "GPA: 3.39 / 4.00",
      coursework: [
        "Telecommunication Network Management",
        "Advanced Computer Networks",
        "Cyber Security",
        "Fiber Optic Communication Networks",
        "Wireless Telecommunications",
      ],
    },
    {
      id: "edu-highschool",
      institution: "SMK N 5 Semarang",
      degree: "Computer and Network Engineering",
      period: "2020 - 2023",
      location: "Semarang, Indonesia",
      gpaOrNote: "Vocational Track",
      coursework: [
        "LAN & WiFi Configuration",
        "Switching & Routing Fundamentals",
        "PC & Hardware Troubleshooting",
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
        "Designing and operating a physical home network topology with MikroTik routing, segmentation, and LAN/WiFi management",
    },
    {
      id: "sk-routing",
      name: "Switching, Routing & ACLs (VLAN, OSPF)",
      category: "Networking & Telecom",
      level: "Core",
      context:
        "Configuring VLANs, OSPF dynamic routing, IPv4/IPv6 addressing, and ACL security rules from CCNA coursework",
    },
    {
      id: "sk-lan-wifi",
      name: "LAN, WiFi & Network Troubleshooting",
      category: "Networking & Telecom",
      level: "Core",
      context:
        "Deploying residential and commercial WiFi/LAN setups and resolving connectivity faults",
    },
    {
      id: "sk-telecom-core",
      name: "Fiber Optic, Wireless & Cyber Security",
      category: "Networking & Telecom",
      level: "Proficient",
      context:
        "Academic and lab grounding in optical transmission, wireless communications, and network security concepts",
    },
    {
      id: "sk-iot",
      name: "Embedded Systems & IoT (ESP32, Orange Pi)",
      category: "DevOps, AI & Tools",
      level: "Core",
      context:
        "Deploying Orange Pi 3 LTS in kiosk mode and integrating thermal, UV flame, SHT20, gas, smoke/heat, ultrasonic, and electrical sensors",
    },
    {
      id: "sk-web-realtime",
      name: "React.js, Tailwind CSS & Socket.IO",
      category: "DevOps, AI & Tools",
      level: "Core",
      context:
        "Building real-time WebSocket and REST API monitoring dashboards with threshold alerts, filtering, and CSV/PDF exports",
    },
    {
      id: "sk-devops-homeserver",
      name: "DevOps & Bare-Metal Home Server",
      category: "DevOps, AI & Tools",
      level: "Core",
      context:
        "Operating a physical server at home for self-hosted services, Linux administration, and network experimentation",
    },
    {
      id: "sk-ai-mcp",
      name: "Autonomous AI Agents, MCP & Webhooks",
      category: "DevOps, AI & Tools",
      level: "Proficient",
      context:
        "Orchestrating AI agents (Hermes, Orca), Model Context Protocol (MCP), LLM APIs, Telegram bots, and automated data extraction",
    },
    {
      id: "sk-itsupport",
      name: "Hardware Repair, OS Setup & Testing",
      category: "DevOps, AI & Tools",
      level: "Core",
      context:
        "Repairing PC, laptop, and printer hardware, installing operating systems, and running functional validation tests",
    },
    {
      id: "sk-docs",
      name: "Technical & Project Documentation",
      category: "Non-Technical",
      level: "Core",
      context:
        "Writing structured deployment records, topology notes, and engineering documentation",
    },
    {
      id: "sk-troubleshooting",
      name: "Systematic Fault Isolation",
      category: "Non-Technical",
      level: "Core",
      context:
        "Tracing problems layer by layer from physical hardware and cabling up to software services",
    },
    {
      id: "sk-communication",
      name: "Client Communication & Service Ops",
      category: "Non-Technical",
      level: "Proficient",
      context:
        "Explaining technical issues clearly to clients and maintaining fast, accurate service during peak hospitality shifts",
    },
  ],

  experience: [
    {
      id: "exp-technofood",
      role: "Embedded & IoT Engineer (Intern)",
      organization: "PT. Technofood Sinergi Indonesia",
      type: "Internship",
      period: "March 2026 - August 2026",
      location: "Semarang",
      summary:
        "Developed a real-time IoT fire protection and utility monitoring dashboard for Kawasan Industri Kendal (KIK) and deployed it on Orange Pi 3 LTS edge hardware.",
      highlights: [
        "Developed a real-time IoT fire protection and utility monitoring dashboard for Kawasan Industri Kendal (KIK) using React.js, Tailwind CSS, REST API, and Socket.IO.",
        "Built 6 modular monitoring views (Overview, Distribution Panel, Building, Hydrant, Smart Gas, History) visualizing electrical, thermal camera, UV flame, SHT20 temperature/humidity, carbon/gas, smoke/heat, and water level sensors.",
        "Implemented automated threshold-based fire alert notifications, historical sensor log filtering by node and time range, and CSV/PDF data exports.",
        "Configured and deployed the web dashboard in kiosk mode on Orange Pi 3 LTS edge hardware and validated real-time updates through functional testing.",
      ],
    },
    {
      id: "exp-bakmi",
      role: "Barista & Cashier",
      organization: "Bakmi Tantjap",
      type: "Work",
      period: "December 2025 - August 2026",
      location: "Semarang",
      summary:
        "Handled beverage preparation, customer service, and cash/digital cashier operations during busy service periods.",
      highlights: [
        "Prepared and served a variety of beverages according to standard recipes, maintaining consistent taste and presentation.",
        "Delivered responsive customer service by taking orders accurately, assisting with menu inquiries, and operating the cashier for cash and digital payments.",
        "Managed daily transaction reconciliation, stock readiness, and bar cleanliness to keep operations smooth during peak hours.",
      ],
    },
    {
      id: "exp-encycoffedia",
      role: "Barista & Beverage Specialist",
      organization: "Encycoffedia",
      type: "Work",
      period: "January 2024 - July 2024",
      location: "Semarang",
      summary:
        "Executed manual brew coffee recipes with attention to consistency and customer-focused communication.",
      highlights: [
        "Developed and executed custom coffee brewing recipes for manual brew methods with strong attention to detail and consistency.",
        "Maintained professional communication with a diverse customer base and applied systematic problem-solving to preserve product quality and customer satisfaction.",
      ],
    },
    {
      id: "exp-dharma",
      role: "Technician - Network & Hardware Support",
      organization: "Dharma Computer",
      type: "Work",
      period: "January 2022 - June 2022",
      location: "Semarang",
      summary:
        "Troubleshot client hardware, installed operating systems, and configured residential and commercial WiFi/LAN networks.",
      highlights: [
        "Performed comprehensive troubleshooting on laptop, PC, and printer hardware, resolving technical issues efficiently.",
        "Configured WiFi and LAN networks for residential and commercial clients to ensure optimal connectivity and performance.",
        "Installed operating systems and software across multiple devices and translated complex technical problems into clear explanations for customers.",
      ],
    },
  ],

  projects: [
    {
      id: "proj-kik-fire-iot",
      title: "IoT Fire Protection & Utility Monitoring Dashboard (KIK)",
      category: "Apps & Systems",
      year: "2026",
      diagram: "snmp",
      imageUrl: "/images/kik-dashboard.webp",
      imageAlt:
        "IoT Fire Protection and Utility Monitoring Dashboard for Kawasan Industri Kendal (KIK)",
      summary:
        "Real-time industrial IoT monitoring web dashboard built for Kawasan Industri Kendal (KIK) and deployed in kiosk mode on Orange Pi 3 LTS.",
      problem:
        "Facility monitoring required unified real-time visibility across electrical panels, hydrants, smart gas, and multi-sensor fire alerts in one operational interface.",
      architecture:
        "Built 6 modular views (Overview, Distribution Panel, Building, Hydrant, Smart Gas, History) in React.js and Tailwind CSS connected to REST API and Socket.IO streams for thermal camera, UV flame, SHT20, gas, smoke/heat, electrical, and water level sensors, running in kiosk mode on Orange Pi 3 LTS.",
      outcome:
        "Delivered automated threshold-based fire alert notifications, node and time-range log filtering, and CSV/PDF data exports verified through functional testing.",
      stack: ["React.js", "Socket.IO", "Orange Pi 3 LTS", "Tailwind CSS"],
      repoUrl: "",
      demoUrl: "",
    },
    {
      id: "proj-homelab-mikrotik",
      title: "Bare-Metal Home Server & MikroTik Network Lab",
      category: "Networking",
      year: "2025",
      diagram: "ospf",
      imageUrl: "/images/network_architecture.gif",
      imageAlt:
        "Diagram Arsitektur Jaringan MikroTik RouterOS untuk Bare-Metal Home Server & MikroTik Network Lab",
      summary:
        "Personal physical server infrastructure and MikroTik RouterOS network architecture used for routing experiments and self-hosted tools.",
      problem:
        "Software-only simulators do not capture real physical cabling, hardware resource limits, or persistent local service routing behavior.",
      architecture:
        "Combined a physical bare-metal home server running Linux services with a MikroTik RouterOS gateway configured for structured LAN/WiFi segmentation, IPv4 addressing, and traffic control.",
      outcome:
        "Maintains an always-available local environment for testing network topologies, server administration, and infrastructure deployments.",
      stack: ["MikroTik RouterOS", "Linux Server", "LAN & WiFi", "IPv4/IPv6"],
      repoUrl: "",
      demoUrl: "",
    },
    {
      id: "proj-ai-mcp-orchestration",
      title: "Autonomous AI Agents & MCP Workflow Orchestration",
      category: "AI & Automation",
      year: "2026",
      diagram: "cloud",
      imageUrl: "/images/hermes-agent.webp",
      imageAlt:
        "Autonomous AI Agents and MCP Workflow Orchestration with Hermes Agent",
      summary:
        "Automated agent pipelines combining Hermes and Orca workflows, Model Context Protocol (MCP), LLM APIs, webhooks, and Telegram bots.",
      problem:
        "Multi-step data extraction and repetitive operational checks across web endpoints and chat tools become slow when triggered manually.",
      architecture:
        "Connected autonomous AI agent workflows with MCP tool interfaces, webhook listeners, LLM API calls, automated data extraction routines, and Telegram Bot integration.",
      outcome:
        "Enabled structured data extraction and command-driven agent automation triggered via webhooks and Telegram.",
      stack: ["MCP", "LLM API", "Webhooks", "Telegram Bot"],
      repoUrl: "",
      demoUrl: "",
    },
    {
      id: "proj-zencoc",
      title: "ZenCOC - Clash of Clans Monitoring System",
      category: "Apps & Systems",
      year: "2026",
      diagram: "snmp",
      imageUrl: "/images/zencoc.webp",
      imageAlt:
        "ZenCOC Clash of Clans Monitoring System dashboard interface",
      summary:
        "Autonomous Rust backend and Tauri 2 thin client for real-time Clash of Clans clan, war, CWL, donation, and progression monitoring, with semi-realtime builder tracking via village JSON export.",
      problem:
        "The official Clash of Clans API only exposes current-state snapshots and limited war logs, leaving clan leaders without historical trends, missed-attack alerts, or objective rotation metrics.",
      architecture:
        "Built an independent Rust backend (Tokio, Axum REST API, sqlx + SQLite WAL) that polls the CoC API with rate-limiting, diffs snapshots to detect events, computes 0-100 performance scores, and pushes Telegram/ntfy alerts, paired with a Svelte 5 and Tauri 2 thin client for Windows and Android.",
      outcome:
        "Monitors clan, war/CWL, raid weekends, donations, and upgrade progression in real time, with semi-realtime builder tracking via JSON village export.",
      stack: ["Rust", "Tauri 2", "Svelte 5", "Axum", "SQLite", "Telegram Bot"],
      repoUrl: "",
      demoUrl: "",
    },
    {
      id: "proj-ui-reference-vault",
      title: "UI Reference Vault - AI UI/UX Context & Design System",
      category: "AI & Automation",
      year: "2026",
      diagram: "web",
      imageUrl: "/images/ui-reference.webp",
      imageAlt:
        "UI Reference Vault Obsidian gallery and Progressive Disclosure system for AI UI/UX",
      summary:
        "Progressive Disclosure UI/UX knowledge vault and global agent skill engineered to guide AI coding agents toward consistent, reference-backed interfaces without context-window bloat.",
      problem:
        "Dumping dozens of UI references into a single large DESIGN.md causes context-window bloat and style dilution, leading AI agents to produce generic, inconsistent interfaces.",
      architecture:
        "Built a 3-layer Library + Index architecture: Layer 1 Router (ui-reference-vault global skill), Layer 2 Lightweight Master Index (INDEX.md with structured YAML taxonomy), and Layer 3 Deep Dive (01-References/ markdown specs + 03-Attachments/ visual screenshots), paired with Obsidian UI-Gallery.base visual browsing and batch inbox ingestion.",
      outcome:
        "Curates 27+ structured UI references, moodboards, and metadata schemas so AI agents retrieve only the top 2-3 matching references per task to extract design tokens, spacing rhythms, and component patterns.",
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
      year: "Verified",
      credentialId: "",
      focus:
        "OSPF routing, WAN concepts, network security, ACLs, and network automation fundamentals.",
      verifyUrl: "",
    },
    {
      id: "cert-ccna-srwe",
      title: "CCNA: Switching, Routing, and Wireless Essentials",
      issuer: "Cisco Networking Academy",
      year: "Verified",
      credentialId: "",
      focus:
        "VLANs, routing, and basic wireless configuration and troubleshooting.",
      verifyUrl: "",
    },
    {
      id: "cert-ccna-itn",
      title: "CCNA: Introduction to Networks",
      issuer: "Cisco Networking Academy",
      year: "Verified",
      credentialId: "",
      focus:
        "Core concepts of network architecture, small LAN configuration, and IPv4/IPv6 addressing.",
      verifyUrl: "",
    },
    {
      id: "cert-it-essentials",
      title: "IT Essentials",
      issuer: "Cisco Networking Academy",
      year: "Verified",
      credentialId: "",
      focus:
        "Fundamental PC hardware, operating systems, basic troubleshooting, and intro networking skills.",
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
      "Public safety note: Only email and city-level location are published here. Phone number, home street address, and private ID numbers stay excluded.",
  },
};
