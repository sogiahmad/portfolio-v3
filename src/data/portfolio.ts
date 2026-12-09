export interface ServiceItem {
  id: string;
  number: string;
  tabLabel: string;
  tabColor: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  year: string;
  title: string;
  subtitle: string;
  tags: string[];
  palette: string[];
  summary: string;
  impact: string[];
  images: [string, string];
  slotLabels: [string, string];
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  role: string;
  period: string;
  chapter: string;
  location: string;
  badge: string;
  summary: string;
  metrics: string;
  slotLabel: string;
  image?: string;
}

export const PROFILE_DATA = {
  brand: "SYAUQI",
  brandLower: "syauqi",
  fullName: "SYAUQI AHMAD",
  roleBadge: "FULL-STACK WEB & BACKEND DEVELOPER",
  location: "BASED IN JAKARTA, INDONESIA",

  heroTagline:
    "FULL-STACK WEB & BACKEND DEVELOPER TURNING IDEAS INTO SECURE, SCALABLE & DATA-DRIVEN DIGITAL SOLUTIONS.",
  aboutParagraph:
    "I'm Syauqi Ahmad, an Information Systems undergraduate at UIN Syarif Hidayatullah Jakarta with hands-on experience building a full-stack hospital IT system (ICT Helpdesk & Asset Management) at Rumah Sakit Pertamina Jaya. Certified across 6 industry credentials including Cisco Cybersecurity, Data Analytics, Python Essentials, and BNSP Computer Programming, I combine full-stack web & backend development, security vulnerability research (CVSS 7.5), data analytics (Python & Tableau), and UI/UX & Knowledge Management System (KMS) conceptual design to build secure, scalable digital solutions.",
  metrics: [
    { value: "3.47", label: "GPA / 4.00 AT UIN JAKARTA" },
    { value: "500+", label: "STUDENT ASPIRATIONS MANAGED" },
    { value: "6", label: "INDUSTRY CERTIFICATIONS" },
  ],
  contact: {
    email: "sogiahmad123@gmail.com",
    phone: "089509925026",
    whatsappUrl: "https://wa.me/6289509925026",
    linkedin: "https://www.linkedin.com/in/uqi19/",
    github: "https://github.com/sogiahmad",
  },
  education: [
    {
      institution: "UIN Syarif Hidayatullah Jakarta",
      degree: "Bachelor of Information Systems",
      period: "2023 – Present",
      note: "GPA: 3.47 / 4.00 • Active in Student Senate (SEMA FST)",
    },
    {
      institution: "SMK Negeri 71 Jakarta",
      degree: "Software Engineering (RPL)",
      period: "2020 – 2023",
      note: "Selected as Eligible Student (Top Tier Graduate) for SNBP",
    },
  ],
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "service-web",
    number: "01",
    tabLabel: "Full-Stack Web",
    tabColor: "#1B6B3A",
    title: "FULL-STACK WEB DEVELOPMENT",
    description:
      "Building responsive, database-driven web applications using Next.js, Python (Flask), CodeIgniter, PHP, and MySQL with RBAC security and clean UI/UX.",
    highlights: [
      "Next.js & Prisma ORM",
      "Python (Flask) & CodeIgniter",
      "MySQL & RBAC Security",
    ],
  },
  {
    id: "service-sec",
    number: "02",
    tabLabel: "Security Research",
    tabColor: "#FF4D00",
    title: "SECURITY VULNERABILITY RESEARCH",
    description:
      "Conducting web application security audits, identifying High-severity (CVSS 7.5) information disclosures, and formulating .htaccess server hardening.",
    highlights: ["CVSS 7.5 Auditing", ".htaccess Hardening", "Risk Mitigation"],
  },
  {
    id: "service-data",
    number: "03",
    tabLabel: "Data & Systems",
    tabColor: "#D99B16",
    title: "DATA ANALYTICS & SYSTEMS",
    description:
      "Transforming large transactional and survey datasets into interactive Tableau dashboards and strategic reports using Python (pandas), SQL, and Excel.",
    highlights: [
      "Tableau Public & Pandas",
      "SQL Querying",
      "327K+ Rows & 500+ Survey Data",
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "proj-01",
    number: "01",
    category: "FULL-STACK SYSTEM",
    year: "2026",
    title: "RSPJ ICT HELPDESK & ASSET SYSTEM",
    subtitle: "Hospital-Wide IT Ticketing & Real-Time Asset Management Platform",
    tags: ["NEXT.JS", "MYSQL", "PRISMA ORM", "RBAC"],
    palette: ["#1B6B3A", "#1C1C1C", "#EBE7E0"],
    summary:
      "Designed and built a full-stack web-based ICT Helpdesk & Asset Management system for Rumah Sakit Pertamina Jaya (RSPJ), replacing a fully manual hospital-wide ticketing and asset-tracking workflow with real-time digital integration.",
    impact: [
      "Replaced manual hospital-wide IT ticketing and asset logs with real-time digital synchronization.",
      "Secured multi-role access (Staff, Technician, Admin) using Role-Based Access Control (RBAC) and password encryption.",
      "Validated system reliability across structured Black-box testing scenarios with a 100% pass rate.",
    ],
    images: ["/images/RSPJ1.png", "/images/RSPJ2.png"],
    slotLabels: [
      "RSPJ • ICT HELPDESK TICKETING DASHBOARD",
      "RSPJ • REAL-TIME ASSET TRACKING & RBAC",
    ],
    repoUrl: "https://github.com/sogiahmad/ict-helpdesk-rspj",
  },
  {
    id: "proj-02",
    number: "02",
    category: "CYBERSECURITY",
    year: "2025",
    title: "VULNERABILITY RESEARCH: INFO DISCLOSURE",
    subtitle: "Government Domain Security Audit & Server Hardening",
    tags: ["CYBERSECURITY", "CVSS 7.5", ".HTACCESS", "HARDENING"],
    palette: ["#FF4D00", "#1C1C1C", "#EBE7E0"],
    summary:
      "Conducted security vulnerability research on a government domain, identifying a High-severity Information Disclosure flaw (CVSS Score 7.5) and engineering server-level remediation.",
    impact: [
      "Identified a High-severity Information Disclosure vulnerability (CVSS Score 7.5), preventing potential sensitive data exposure.",
      "Formulated a remediation strategy via server hardening using .htaccess rules.",
      "Reduced unauthorized directory and file access risks across production endpoints.",
    ],
    images: ["/images/ITSM1.png", "/images/ITSM2.png"],
    slotLabels: [
      "SECURITY AUDIT • CVSS 7.5 ASSESSMENT",
      "REMEDIATION • .HTACCESS SERVER HARDENING",
    ],
  },
  {
    id: "proj-03",
    number: "03",
    category: "FULL-STACK WEB",
    year: "2024",
    title: "JOURNAL & SCIENCE BOOK PLATFORM",
    subtitle: "Digital Library & Academic Repository System",
    tags: ["PYTHON", "FLASK", "MYSQL", "BCRYPT"],
    palette: ["#165B33", "#EBE7E0", "#FF4D00"],
    summary:
      "Developed a full-stack digital library system using Python (Flask) and MySQL, integrating 5+ core modules including role-based authentication, catalog indexing, and dynamic search.",
    impact: [
      "Implemented bcrypt password hashing to guarantee 100% cryptographic protection of user credentials.",
      "Engineered relational MySQL schema for fast multi-keyword filtering across journals and science books.",
      "Built responsive reading & management views tailored for academic accessibility.",
    ],
    images: ["/images/Picture1.png", "/images/Picture2.png"],
    slotLabels: [
      "FLASK CATALOG & SEARCH INTERFACE",
      "MYSQL SCHEMA & AUTHENTICATION VIEW",
    ],
    repoUrl: "https://github.com/sogiahmad/journal-science-book-flask",
  },
  {
    id: "proj-04",
    number: "04",
    category: "E-COMMERCE",
    year: "2023",
    title: "DIMSKUY!! BUSINESS WEB",
    subtitle: "Asynchronous Culinary Landing Page & Automated Ordering System",
    tags: ["PHP", "AJAX", "JAVASCRIPT", "UI/UX"],
    palette: ["#D99B16", "#1C1C1C", "#FF4D00"],
    summary:
      "Built a functional commercial landing page and real-time ordering workflow, automating customer product inquiries through PHP and asynchronous AJAX requests.",
    impact: [
      "Reduced manual order response time by streamlining customer checkout into structured payloads.",
      "Eliminated full-page reloads during cart and inquiry submission using vanilla JS & AJAX.",
      "Designed mobile-first menu showcase optimized for quick customer conversion.",
    ],
    images: ["/images/dimsum.png", "/images/dimsum 1.png"],
    slotLabels: [
      "DIMSKUY!! • STOREFRONT LANDING PAGE",
      "DIMSKUY!! • AJAX ORDERING WORKFLOW",
    ],
    repoUrl: "https://github.com/sogiahmad/dimskuy-web",
  },
  {
    id: "proj-05",
    number: "05",
    category: "COMPANY PROFILE",
    year: "2022",
    title: "MEGA BAJA COMPANY PROFILE",
    subtitle: "Responsive Corporate Website & UI/UX Navigation Redesign",
    tags: ["HTML5", "CSS3", "JAVASCRIPT", "UI/UX"],
    palette: ["#FF4D00", "#1C1C1C", "#EBE7E0"],
    summary:
      "Developed a responsive Company Profile website for Mega Baja using HTML, CSS, and JavaScript, ensuring 100% cross-device accessibility and streamlined user navigation.",
    impact: [
      "Ensured 100% cross-device accessibility across desktop, tablet, and mobile viewports.",
      "Designed UI/UX interfaces that optimized user navigation flow and information clarity.",
      "Collaborated with Senior Developers to align with 95% of project technical requirements.",
    ],
    images: ["/images/portfolio-2.jpg", "/images/portfolio-3.jpg"],
    slotLabels: [
      "MEGA BAJA • COMPANY PROFILE INTERFACE",
      "MEGA BAJA • RESPONSIVE NAVIGATION FLOW",
    ],
  },
  {
    id: "proj-06",
    number: "06",
    category: "FULL-STACK & GIS",
    year: "2026",
    title: "BULUSGEO — URBAN PUBLIC FACILITY WEBGIS",
    subtitle: "Lebak Bulus Public Facility Mapping & Interactive Leaflet Portal",
    tags: ["CODEIGNITER", "LEAFLET.JS", "BOOTSTRAP 4", "JAVASCRIPT"],
    palette: ["#6D28D9", "#1C1C1C", "#EBE7E0"],
    summary:
      "Centralized spatial information for 20 public facilities across 5 categories in Lebak Bulus into an interactive WebGIS portal using CodeIgniter and Leaflet.js, improving local public service discoverability.",
    impact: [
      "Mapped 20 public facilities across Transit & Hub, Education, Healthcare, Worship, and Public Space with keyword and category filtering.",
      "Accelerated citizen navigation by combining instant category search, field-photo verification popups, and direct Google Maps routing in a single responsive interface.",
      "Built multi-basemap Leaflet controls and facility drawer navigation for smooth local exploration.",
    ],
    images: ["/images/bulus1.png", "/images/bulus2.jpeg"],
    slotLabels: [
      "BULUSGEO • LEBAK BULUS PUBLIC FACILITIES GALLERY",
      "BULUSGEO • LANDING HERO, SEARCH & CATEGORY FILTER",
    ],
    repoUrl: "https://github.com/sogiahmad",
  },
  {
    id: "proj-07",
    number: "07",
    category: "INVENTORY & FORECASTING",
    year: "2026",
    title: "SMARTINVT — INVENTORY, FORECASTING & K3 SYSTEM",
    subtitle:
      "Flask & MySQL Stock Management with Depletion Forecasting & K3 Tracking",
    tags: ["PYTHON", "FLASK", "MYSQL", "SCIKIT-LEARN", "PANDAS"],
    palette: ["#10B981", "#FBBF24", "#FF4D00"],
    summary:
      "Replaced manual stock logs with a real-time inventory and transaction system built on Python (Flask) and MySQL, ensuring 100% traceable stock-in and stock-out records.",
    impact: [
      "Reduced stockout and workplace safety risks by integrating automated depletion forecasting and K3 safety equipment lifespan alerts.",
      "Supported timely procurement decisions with real-time stock tracking, transaction history, and market price lookup.",
      "Configured environment variables and Gunicorn support for reliable deployment.",
    ],
    images: ["/images/smartinvt1.png", "/images/smartinvt2.png"],
    slotLabels: [
      "SMARTINVT • INVENTORY & FORECASTING DASHBOARD",
      "SMARTINVT • STOCK TRANSACTIONS & K3 MONITORING",
    ],
    repoUrl: "https://github.com/sogiahmad/smartinvt-flask",
  },
  {
    id: "proj-08",
    number: "08",
    category: "DATA ANALYTICS & BI",
    year: "2026",
    title: "E-COMMERCE DISCOUNT & PROFITABILITY EVALUATION",
    subtitle:
      "327K+ Transaction Pipeline & Interactive Tableau Public Dashboard (2021–2025)",
    tags: ["TABLEAU PUBLIC", "PYTHON", "PANDAS", "GOOGLE COLAB"],
    palette: ["#2563EB", "#1C1C1C", "#EBE7E0"],
    summary:
      "Analyzed 327,028 e-commerce transaction records across 15 product categories (2021–2025) using Python (pandas) and Tableau Public, pinpointing the 1%–20% discount range as the primary profit driver generating 77.90% of total net profit.",
    impact: [
      "Formulated data-backed promotional guardrails by flagging extreme discounts (>40%) that erode margins into net losses on vulnerable categories like Electronics (-6.29% margin).",
      "Built an interactive Tableau Public dashboard combining KPI cards, dual-axis profit-margin charts, and category sensitivity filters for safer margin control.",
      "Processed and engineered relational e-commerce tables in Python (pandas) into a visualization-ready dataset.",
    ],
    images: ["/images/tableau1.png", "/images/tableau2.png"],
    slotLabels: [
      "TABLEAU PUBLIC • DISCOUNT & PROFITABILITY DASHBOARD",
      "PYTHON PANDAS • CATEGORY SENSITIVITY & CORRELATION",
    ],
  },
  {
    id: "proj-09",
    number: "09",
    category: "UI/UX & KMS DESIGN",
    year: "2026",
    title: "SI-KNOWLEDGEHUB — KMS & INTEGRATED STUDENT PORTAL",
    subtitle:
      "Conceptual Web UI & Information Architecture for Information Systems UIN Jakarta",
    tags: [
      "UI/UX DESIGN",
      "INFORMATION ARCHITECTURE",
      "FIGMA",
      "KNOWLEDGE MANAGEMENT",
    ],
    palette: ["#0284C7", "#FBBF24", "#1C1C1C"],
    summary:
      "Led the web UI concept design and interactive Figma prototyping in a 3-person team (Group 2) for SI-KnowledgeHub, a centralized Knowledge Management System & Integrated Student Service Portal concept for the Information Systems Study Program at UIN Syarif Hidayatullah Jakarta.",
    impact: [
      "Designed an integrated portal interface consolidating thesis SOPs, MBKM conversion guides, official templates, and self-service academic workflows into a single searchable hub.",
      "Structured a 7-stage Knowledge Management lifecycle (Identify, Capture, Validate, Store, Share, Use, Update) and role-based governance across Students, Knowledge Owners, Knowledge Admins, and Alumni.",
      "Established content verification badges, versioning indicators, and periodic review controls to prevent outdated academic guidance and repetitive administrative inquiries.",
    ],
    images: ["/images/kms1.jpeg", "/images/kms2.jpeg"],
    slotLabels: [
      "SI-KNOWLEDGEHUB • PORTAL HERO & REPOSITORY SEARCH UI",
      "SI-KNOWLEDGEHUB • INTEGRATED SERVICES & KMS GOVERNANCE",
    ],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "exp-01",
    title: "Rumah Sakit Pertamina Jaya (RSPJ)",
    role: "Information Systems Intern",
    period: "APR 2026 – MAY 2026",
    chapter: "WORK EXPERIENCE",
    location: "Jakarta, Indonesia",
    badge: "100% BLACK-BOX TEST PASS RATE",
    summary:
      "Designed and built a full-stack web-based ICT Helpdesk & Asset Management system (Next.js, MySQL, Prisma ORM), replacing a fully manual hospital-wide ticketing and asset-tracking process with real-time digital integration.",
    metrics:
      "Secured Staff, Technician & Admin workflows via RBAC with 100% Black-box test pass rate.",
    slotLabel: "SLOT EXP-01 • RSPJ ICT HELPDESK & ASSET SYSTEM",
    image: "/images/RSPJ3.png",
  },
  {
    id: "exp-02",
    title: "Mega Baja — IT Analyst Intern",
    role: "Information Technology Analyst Intern",
    period: "APR 2022 – JUN 2022",
    chapter: "WORK EXPERIENCE",
    location: "Jakarta, Indonesia",
    badge: "100% CROSS-DEVICE ACCESSIBILITY",
    summary:
      "Developed a responsive Company Profile website using HTML, CSS, and JavaScript while designing UI/UX navigation flows alongside Senior Developers.",
    metrics:
      "Aligned with 95% of project technical requirements & 100% cross-device compatibility.",
    slotLabel: "SLOT EXP-02 • MEGA BAJA COMPANY PROFILE MOCKUP",
    image: "/images/mgbaja.jpg",
  },
  {
    id: "exp-03",
    title: "SEMA FST UIN Jakarta",
    role: "Member of Aspiration Commission",
    period: "2025 – PRESENT",
    chapter: "STUDENT SENATE",
    location: "UIN Syarif Hidayatullah Jakarta",
    badge: "500+ STUDENT CONSTITUENTS",
    summary:
      "Managed, structured, and advocated academic & facility aspirations from over 500 FST students directly to the faculty deanery using data-driven survey reports.",
    metrics:
      "Processed 500+ student survey responses into actionable deanery policy briefs.",
    slotLabel: "SLOT EXP-03 • SEMA FST ASPIRATION DATA REPORT",
    image: "/images/sema.png",
  },
  {
    id: "exp-04",
    title: "GDGOC UIN Jakarta",
    role: "Google Developer Groups On Campus Member",
    period: "DEC 2024 – DEC 2025",
    chapter: "DEVELOPER COMMUNITY",
    location: "UIN Syarif Hidayatullah Jakarta",
    badge: "40+ HOURS INTENSIVE TRAINING",
    summary:
      "Selected for a Google-supported developer community, completing 40+ hours of hands-on workshops in SQL databases, UI/UX engineering, and Back-End Web Development.",
    metrics:
      "Certified in Web Development (Back-End) by GDGOC & OrCampus (2025).",
    slotLabel: "SLOT EXP-04 • GDGOC UIN JAKARTA WORKSHOP",
    image: "/images/gdgoc.jpg",
  },
  {
    id: "exp-05",
    title: "Meetup Sistem Informasi",
    role: "Staff of K3 Division & Kabim Staff",
    period: "2024 – 2025",
    chapter: "CAMPUS LEADERSHIP",
    location: "Information Systems Dept.",
    badge: "200+ ATTENDEES & 50+ MENTEES",
    summary:
      "Designed 3+ emergency protocols and risk management plans for 200+ event attendees (K3 Division 2024), and mentored 50+ junior students in organizational leadership (Kabim 2025).",
    metrics:
      "Zero safety incidents across 200+ participants; guided 50+ freshmen.",
    slotLabel: "SLOT EXP-05 • MEETUP SISTEM INFORMASI",
    image: "/images/metup.jpg",
  },
  {
    id: "exp-06",
    title: "Milad Sistem Informasi",
    role: "Staff of Logistics & Equipment",
    period: "AUG 2024 – SEP 2024",
    chapter: "EVENT OPERATIONS",
    location: "Information Systems Dept.",
    badge: "ZERO-DEFICIT INVENTORY",
    summary:
      "Managed technical equipment inventory and cross-division facility procurement for the major departmental anniversary event serving hundreds of participants.",
    metrics:
      "100% technical facility availability with zero equipment deficit.",
    slotLabel: "SLOT EXP-06 • MILAD SISTEM INFORMASI",
    image: "/images/milad.jpeg",
  },
];