"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  ImageIcon,
  MoreHorizontal,
  ShieldCheck,
  X,
} from "lucide-react";

type CredentialFilter = "ALL" | "DEV_WEB" | "DATA_AI_SEC" | "ORG_INTERN";

interface CredentialEntry {
  id: string;
  code: string;
  title: string;
  groupLabel: string;
  category: Exclude<CredentialFilter, "ALL">;
  badge: "CERTIFICATE";
  image: string;
  description: string;
}

const CREDENTIALS_LIST: CredentialEntry[] = [
  {
    id: "cred-01",
    code: "01",
    title: "Certificate (Back End) Class",
    groupLabel: "Back-End Engineering",
    category: "DEV_WEB",
    badge: "CERTIFICATE",
    image: "/images/Certificate (Back End) Class.jpg",
    description:
      "Completed structured back-end development coursework covering server logic, request-response flow, and application service architecture.",
  },
  {
    id: "cred-02",
    code: "02",
    title: "Certificate AI Fundamentals Foundations for Understanding AI",
    groupLabel: "Artificial Intelligence",
    category: "DATA_AI_SEC",
    badge: "CERTIFICATE",
    image:
      "/images/Certificate AI Fundamentals Foundations for Understanding AI.jpg",
    description:
      "Built foundational literacy in artificial intelligence concepts, model workflows, and practical AI applications.",
  },
  {
    id: "cred-03",
    code: "03",
    title: "Certificate Data Analytics Essentials",
    groupLabel: "Data Analytics",
    category: "DATA_AI_SEC",
    badge: "CERTIFICATE",
    image: "/images/Certificate Data Analytics Essentials.jpg",
    description:
      "Covers data preparation, exploratory analysis, structured querying, and turning raw datasets into clear analytical insights.",
  },
  {
    id: "cred-04",
    code: "04",
    title: "Certificate HTML",
    groupLabel: "Web Foundations",
    category: "DEV_WEB",
    badge: "CERTIFICATE",
    image: "/images/Certificate HTML.jfif",
    description:
      "Demonstrates foundational proficiency in semantic HTML markup and accessible document structure for the web.",
  },
  {
    id: "cred-05",
    code: "05",
    title: "Certificate Internship",
    groupLabel: "Practical Experience",
    category: "ORG_INTERN",
    badge: "CERTIFICATE",
    image: "/images/Certificate Internship.jpg",
    description:
      "Recognizes hands-on internship experience and practical contribution within a real-world working environment.",
  },
  {
    id: "cred-06",
    code: "06",
    title: "Certificate Introduction to Cybersecurity",
    groupLabel: "Cybersecurity",
    category: "DATA_AI_SEC",
    badge: "CERTIFICATE",
    image: "/images/Certificate Introduction to Cybersecurity.jpg",
    description:
      "Covers threat landscapes, network defense fundamentals, vulnerability awareness, and digital data protection practices.",
  },
  {
    id: "cred-07",
    code: "07",
    title: "Certificate IT Customer Support Basics",
    groupLabel: "IT Operations & Support",
    category: "DATA_AI_SEC",
    badge: "CERTIFICATE",
    image: "/images/Certificate IT Customer Support Basics.jpg",
    description:
      "Focuses on systematic technical troubleshooting, service desk workflows, and clear user support communication.",
  },
  {
    id: "cred-08",
    code: "08",
    title: "Certificate Java",
    groupLabel: "Programming",
    category: "DEV_WEB",
    badge: "CERTIFICATE",
    image: "/images/Certificate Java.jfif",
    description:
      "Verifies core programming logic, structured syntax, and object-oriented fundamentals in Java.",
  },
  {
    id: "cred-09",
    code: "09",
    title: "Certificate Member",
    groupLabel: "Community & Organization",
    category: "ORG_INTERN",
    badge: "CERTIFICATE",
    image: "/images/Certificate Member.jpg",
    description:
      "Official membership credential reflecting active participation in technical and campus community initiatives.",
  },
  {
    id: "cred-10",
    code: "10",
    title: "Certificate Optimizing Generative AI",
    groupLabel: "Generative AI",
    category: "DATA_AI_SEC",
    badge: "CERTIFICATE",
    image: "/images/Certificate Optimizing Generative AI.jpg",
    description:
      "Focuses on effective prompting, workflow optimization, and responsible use of generative AI tools.",
  },
  {
    id: "cred-11",
    code: "11",
    title: "Certificate Python Essentials 1",
    groupLabel: "Python Programming",
    category: "DEV_WEB",
    badge: "CERTIFICATE",
    image: "/images/Certificate Python Essentials 1.jpg",
    description:
      "Covers core Python syntax, data types, control flow, functions, and structured algorithmic problem solving.",
  },
  {
    id: "cred-12",
    code: "12",
    title: "Certificate Python Essentials 2",
    groupLabel: "Python Programming",
    category: "DEV_WEB",
    badge: "CERTIFICATE",
    image: "/images/Certificate Python Essentials 2.jpg",
    description:
      "Advances into modular packages, exception handling, object-oriented programming, and clean Python architecture.",
  },
  {
    id: "cred-13",
    code: "13",
    title: "Certificate Sekolah Legislatif",
    groupLabel: "Leadership & Governance",
    category: "ORG_INTERN",
    badge: "CERTIFICATE",
    image: "/images/Certificate Sekolah Legislatif.jpeg",
    description:
      "Completed legislative training strengthening structured advocacy, policy review, and organizational governance.",
  },
  {
    id: "cred-14",
    code: "14",
    title: "Certificate SQL",
    groupLabel: "Database & SQL",
    category: "DEV_WEB",
    badge: "CERTIFICATE",
    image: "/images/Certificate SQL.jfif",
    description:
      "Covers relational database querying, joins, aggregations, and structured data retrieval with SQL.",
  },
  {
    id: "cred-15",
    code: "15",
    title: "Certificate Textplorum",
    groupLabel: "Programs & Events",
    category: "ORG_INTERN",
    badge: "CERTIFICATE",
    image: "/images/Certificate Textplorum.jpeg",
    description:
      "Awarded for participation in the Textplorum program as part of academic and community engagement.",
  },
];

const FOLDER_TILES: {
  key: CredentialFilter;
  total: number;
  title: string;
  thumb: string;
}[] = [
  {
    key: "ALL",
    total: CREDENTIALS_LIST.length,
    title: "All Certificates",
    thumb: "/images/Certificate Python Essentials 1.jpg",
  },
  {
    key: "DEV_WEB",
    total: CREDENTIALS_LIST.filter((item) => item.category === "DEV_WEB")
      .length,
    title: "Code, Web & SQL",
    thumb: "/images/Certificate (Back End) Class.jpg",
  },
  {
    key: "DATA_AI_SEC",
    total: CREDENTIALS_LIST.filter((item) => item.category === "DATA_AI_SEC")
      .length,
    title: "Data, AI & Security",
    thumb: "/images/Certificate Introduction to Cybersecurity.jpg",
  },
  {
    key: "ORG_INTERN",
    total: CREDENTIALS_LIST.filter((item) => item.category === "ORG_INTERN")
      .length,
    title: "Internship & Activities",
    thumb: "/images/Certificate Internship.jpg",
  },
];

export default function CertificationsSection() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<CredentialFilter>("ALL");
  const [slideIndex, setSlideIndex] = useState(0);
  const [brokenThumbs, setBrokenThumbs] = useState<Record<string, boolean>>({});

  const visibleEntries =
    selectedFilter === "ALL"
      ? CREDENTIALS_LIST
      : CREDENTIALS_LIST.filter((item) => item.category === selectedFilter);

  const activeEntry = visibleEntries[slideIndex] ?? visibleEntries[0];

  const openViewerAt = (filter: CredentialFilter) => {
    setSelectedFilter(filter);
    setSlideIndex(0);
    setModalVisible(true);
  };

  const switchFilterTab = (filter: CredentialFilter) => {
    setSelectedFilter(filter);
    setSlideIndex(0);
  };

  const goPrevious = useCallback(() => {
    setSlideIndex((prev) =>
      prev === 0 ? visibleEntries.length - 1 : prev - 1
    );
  }, [visibleEntries.length]);

  const goNext = useCallback(() => {
    setSlideIndex((prev) =>
      prev === visibleEntries.length - 1 ? 0 : prev + 1
    );
  }, [visibleEntries.length]);

  useEffect(() => {
    if (!modalVisible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.setAttribute("data-modal-open", "true");
    window.dispatchEvent(new Event("lenis:stop"));

    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.removeAttribute("data-modal-open");
      window.dispatchEvent(new Event("lenis:start"));
    };
  }, [modalVisible]);

  useEffect(() => {
    if (!modalVisible) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalVisible(false);
      if (e.key === "ArrowLeft") goPrevious();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [modalVisible, goPrevious, goNext]);

  const handleImgError = (src: string) => {
    setBrokenThumbs((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <section
      id="certifications"
      className="relative z-10 py-16 md:py-24 px-6 md:px-12 bg-obsidian border-t border-white/[0.1] overflow-hidden"
    >
      {/* Grand Ambient Backdrop: Grid + Gold/Amber Radial Glow + Subtle Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none"
      >
        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full blur-3xl opacity-35"
          style={{
            background:
              "radial-gradient(circle, rgba(251,191,36,0.22) 0%, rgba(255,77,0,0.12) 45%, transparent 75%)",
          }}
        />
        <div
          className="absolute bottom-0 inset-x-0 h-44"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.65), transparent)",
          }}
        />
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden">
          <span className="font-display uppercase text-[clamp(5.5rem,16vw,14rem)] leading-none tracking-[-0.04em] text-white/[0.025] whitespace-nowrap">
            CERTIFICATES
          </span>
        </div>
      </div>

      <div className="relative z-10 max-w-[1140px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.24em] text-amber-300/85 uppercase mb-2.5">
            VERIFIED CREDENTIALS &amp; TRAINING ARCHIVE
          </p>
          <h2 className="font-display uppercase text-[clamp(2.3rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.03em] heading-metallic">
            CERTIFICATES
          </h2>
          <p className="mt-3 max-w-xl mx-auto font-sans text-xs sm:text-sm text-neutral-400">
            Select any folder below to browse certificates across software
            engineering, data &amp; security, and organizational activities.
          </p>
        </div>

        {/* Folder Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FOLDER_TILES.map((folder) => {
            const imgFailed = brokenThumbs[folder.thumb];
            return (
              <button
                key={folder.key}
                type="button"
                onClick={() => openViewerAt(folder.key)}
                className="group relative pt-5 text-left focus:outline-none cursor-pointer transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="w-24 h-5 rounded-t-xl bg-[#1C1B19] border-t border-x border-white/[0.14] group-hover:border-amber-400/50 transition-colors" />

                <div className="relative rounded-b-2xl rounded-tr-2xl bg-[#141413]/95 border border-white/[0.12] group-hover:border-amber-400/55 shadow-[0_18px_40px_rgba(0,0,0,0.7)] overflow-hidden backdrop-blur-sm">
                  <div className="px-3.5 pt-3">
                    <div className="relative h-24 rounded-t-xl bg-[#F4F2ED] border border-black/10 overflow-hidden shadow-inner transition-transform duration-300 group-hover:-translate-y-1">
                      {!imgFailed ? (
                        <img
                          src={folder.thumb}
                          alt={folder.title}
                          onError={() => handleImgError(folder.thumb)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full p-3 flex flex-col justify-between bg-gradient-to-br from-[#F7F5F0] to-[#E6E1D6] text-neutral-800">
                          <div className="flex items-center justify-between">
                            <span className="w-6 h-1.5 rounded-full bg-amber-500/80" />
                            <Award className="w-4 h-4 text-amber-600" />
                          </div>
                          <div>
                            <div className="h-1.5 w-3/4 rounded bg-neutral-400/50 mb-1.5" />
                            <div className="h-1.5 w-1/2 rounded bg-neutral-400/35" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="relative z-10 -mt-5 rounded-t-2xl bg-gradient-to-b from-[#1F1E1C] to-[#131211] border-t border-white/[0.14] group-hover:border-amber-400/40 px-5 py-4 flex items-end justify-between">
                    <div>
                      <div className="font-display text-2xl sm:text-3xl text-white group-hover:text-amber-300 transition-colors tabular-nums leading-none">
                        {folder.total}
                      </div>
                      <div className="mt-1.5 font-sans font-semibold text-xs sm:text-sm text-neutral-300">
                        {folder.title}
                      </div>
                    </div>

                    <span className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 group-hover:border-amber-400/50 group-hover:bg-amber-400/15 flex items-center justify-center text-neutral-300 group-hover:text-amber-300 transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Single-Screen Certificate Viewer Modal */}
      {modalVisible && activeEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Certificates Showcase"
          onClick={() => setModalVisible(false)}
          onWheel={(e) => e.stopPropagation()}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-hidden"
        >
          <div
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92dvh] rounded-3xl bg-[#111110] border border-white/[0.14] shadow-[0_28px_80px_rgba(0,0,0,0.9)] flex flex-col justify-between overflow-hidden"
          >
            {/* Header & Category Tabs */}
            <div className="px-5 sm:px-7 pt-4 pb-3 border-b border-white/[0.08] shrink-0">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-amber-300 uppercase shrink-0">
                    <FolderOpen className="w-3.5 h-3.5 text-accent" />
                    <span>CREDENTIAL ARCHIVE</span>
                  </span>
                  <span className="text-neutral-600">·</span>
                  <h3 className="font-sans font-extrabold text-base sm:text-lg text-white truncate">
                    Certificates Preview
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setModalVisible(false)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 flex items-center justify-center text-neutral-300 hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                {(
                  [
                    {
                      key: "ALL",
                      label: `All (${CREDENTIALS_LIST.length})`,
                    },
                    {
                      key: "DEV_WEB",
                      label: `Code, Web & SQL (${
                        CREDENTIALS_LIST.filter((c) => c.category === "DEV_WEB")
                          .length
                      })`,
                    },
                    {
                      key: "DATA_AI_SEC",
                      label: `Data, AI & Security (${
                        CREDENTIALS_LIST.filter(
                          (c) => c.category === "DATA_AI_SEC"
                        ).length
                      })`,
                    },
                    {
                      key: "ORG_INTERN",
                      label: `Internship & Activities (${
                        CREDENTIALS_LIST.filter(
                          (c) => c.category === "ORG_INTERN"
                        ).length
                      })`,
                    },
                  ] as const
                ).map((tab) => {
                  const isCurrent = selectedFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => switchFilterTab(tab.key)}
                      className={`px-3 py-1 rounded-full font-sans font-bold text-[11px] transition-all cursor-pointer ${
                        isCurrent
                          ? "bg-accent text-white shadow-[0_0_16px_rgba(255,77,0,0.4)]"
                          : "bg-white/[0.04] text-neutral-300 border border-white/10 hover:border-amber-400/45 hover:text-amber-300"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Image Frame + Description Below + Controls */}
            <div className="px-5 sm:px-7 py-3.5 flex-1 min-h-0 flex flex-col justify-between gap-3">
              <div className="relative rounded-2xl bg-[#0C0C0B] border border-white/[0.1] h-[34vh] sm:h-[40vh] flex items-center justify-center overflow-hidden shrink-0">
                <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/80 border border-amber-400/40 font-mono text-[9px] font-bold tracking-[0.14em] text-amber-300 uppercase">
                  <ShieldCheck className="w-3 h-3 text-accent" />
                  <span>{activeEntry.badge}</span>
                </span>

                <span className="absolute top-2.5 right-2.5 z-10 px-2.5 py-0.5 rounded-full bg-black/80 border border-white/10 font-mono text-[9px] tracking-[0.12em] text-neutral-300 uppercase">
                  {activeEntry.code} · {slideIndex + 1}/{visibleEntries.length}
                </span>

                {!brokenThumbs[activeEntry.image] ? (
                  <img
                    src={activeEntry.image}
                    alt={activeEntry.title}
                    onError={() => handleImgError(activeEntry.image)}
                    className="w-full h-full object-contain p-2"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-center p-4 bg-gradient-to-br from-[#191816] via-[#121110] to-[#0D0D0C]">
                    <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/35 flex items-center justify-center mb-2">
                      <ImageIcon className="w-5 h-5 text-amber-300" />
                    </div>
                    <p className="font-sans font-bold text-sm text-white">
                      {activeEntry.title}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-neutral-400">
                      Check file: public{activeEntry.image}
                    </p>
                  </div>
                )}

                {visibleEntries.length > 1 && (
                  <button
                    type="button"
                    onClick={goPrevious}
                    aria-label="Previous certificate"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/75 hover:bg-accent border border-white/20 hover:border-accent flex items-center justify-center text-white transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                )}

                {visibleEntries.length > 1 && (
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next certificate"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/75 hover:bg-accent border border-white/20 hover:border-accent flex items-center justify-center text-white transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Description Below Certificate Image */}
              <div className="rounded-2xl bg-[#181715] border border-white/[0.1] px-4 py-3 shrink-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-sans font-extrabold text-sm sm:text-base text-white">
                    {activeEntry.title}
                  </h4>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-amber-300/90 uppercase">
                    {activeEntry.groupLabel}
                  </span>
                </div>
                <p className="mt-1 font-sans text-xs sm:text-[13px] text-neutral-300 leading-relaxed">
                  {activeEntry.description}
                </p>
              </div>

              {/* Bottom Controls */}
              <div className="flex items-center justify-between gap-3 pt-0.5 shrink-0">
                <button
                  type="button"
                  onClick={goPrevious}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 font-mono text-[11px] font-bold text-neutral-200 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5 text-amber-300" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {visibleEntries.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Certificate ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === slideIndex
                          ? "w-5 bg-amber-300"
                          : "w-2 bg-white/25 hover:bg-white/45"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 font-mono text-[11px] font-bold text-neutral-200 transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5 text-amber-300" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}