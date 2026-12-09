"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Database,
  Code2,
  FileCode2,
  Palette,
  BarChart3,
  Terminal,
  GitBranch,
  Server,
  Compass,
  Layers,
  Pause,
  Play,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type TechGroup = "all" | "web" | "data-gis";

interface TechStackCard {
  id: string;
  label: string;
  group: "web" | "data-gis";
  badgeText: string;
  logoSrc: string;
  iconType:
    | "db"
    | "python"
    | "js"
    | "gis"
    | "html"
    | "css"
    | "data"
    | "backend"
    | "git"
    | "orm";
  accentClass: string;
}

const STACK_CARDS: TechStackCard[] = [
  {
    id: "nextjs",
    label: "NEXT.JS",
    group: "web",
    badgeText: "FRAMEWORK",
    logoSrc: "/images/Next.js.png",
    iconType: "backend",
    accentClass: "text-white",
  },
  {
    id: "prisma",
    label: "PRISMA ORM",
    group: "web",
    badgeText: "ORM",
    logoSrc: "/images/prisma (1).png",
    iconType: "orm",
    accentClass: "text-emerald-400",
  },
  {
    id: "flask",
    label: "FLASK",
    group: "web",
    badgeText: "BACKEND",
    logoSrc: "/images/Flask.png",
    iconType: "backend",
    accentClass: "text-amber-300",
  },
  {
    id: "codeigniter",
    label: "CODEIGNITER",
    group: "web",
    badgeText: "PHP MVC",
    logoSrc: "/images/CodeIgniter.png",
    iconType: "backend",
    accentClass: "text-orange-400",
  },
  {
    id: "javascript",
    label: "JAVASCRIPT",
    group: "web",
    badgeText: "FRONTEND",
    logoSrc: "/images/JavaScript.png",
    iconType: "js",
    accentClass: "text-yellow-300",
  },
  {
    id: "html5",
    label: "HTML5",
    group: "web",
    badgeText: "MARKUP",
    logoSrc: "/images/HTML5.png",
    iconType: "html",
    accentClass: "text-accent",
  },
  {
    id: "css3",
    label: "CSS3 & UI/UX",
    group: "web",
    badgeText: "STYLING",
    logoSrc: "/images/CSS3.png",
    iconType: "css",
    accentClass: "text-pink-400",
  },
  {
    id: "git",
    label: "GIT & GITHUB",
    group: "web",
    badgeText: "VERSIONING",
    logoSrc: "/images/Git.png",
    iconType: "git",
    accentClass: "text-orange-400",
  },
  {
    id: "python",
    label: "PYTHON & PANDAS",
    group: "data-gis",
    badgeText: "DATA & LOGIC",
    logoSrc: "/images/Python.png",
    iconType: "python",
    accentClass: "text-amber-300",
  },
  {
    id: "mysql",
    label: "MYSQL & SQL",
    group: "data-gis",
    badgeText: "DATABASE",
    logoSrc: "/images/MySQL.png",
    iconType: "db",
    accentClass: "text-cyan-400",
  },
  {
    id: "leaflet",
    label: "LEAFLET WEBGIS",
    group: "data-gis",
    badgeText: "SPATIAL",
    logoSrc: "/images/leaflet (1).png",
    iconType: "gis",
    accentClass: "text-emerald-400",
  },
  {
    id: "tableau",
    label: "TABLEAU PUBLIC",
    group: "data-gis",
    badgeText: "ANALYTICS",
    logoSrc: "/images/tableau (1).png",
    iconType: "data",
    accentClass: "text-sky-400",
  },
];

function renderFallbackIcon(
  iconType: TechStackCard["iconType"],
  accentClass: string
) {
  const cls = `w-6 h-6 ${accentClass}`;
  switch (iconType) {
    case "db":
      return <Database className={cls} />;
    case "python":
      return <Code2 className={cls} />;
    case "js":
      return <Terminal className={cls} />;
    case "gis":
      return <Compass className={cls} />;
    case "html":
      return <FileCode2 className={cls} />;
    case "css":
      return <Palette className={cls} />;
    case "data":
      return <BarChart3 className={cls} />;
    case "orm":
      return <Layers className={cls} />;
    case "backend":
      return <Server className={cls} />;
    case "git":
      return <GitBranch className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

export default function TechMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<TechGroup>("all");
  const [isPaused, setIsPaused] = useState(false);
  const [filterTick, setFilterTick] = useState(0);
  const [brokenLogos, setBrokenLogos] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".marquee-entrance", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play reverse play reverse",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const filtered =
    filter === "all"
      ? STACK_CARDS
      : STACK_CARDS.filter((item) => item.group === filter);

  const baseList = filtered.length > 0 ? filtered : STACK_CARDS;
  const topRowItems = [...baseList, ...baseList, ...baseList];
  const bottomRowItems = [
    ...baseList.slice().reverse(),
    ...baseList.slice().reverse(),
    ...baseList.slice().reverse(),
  ];

  const handleLogoError = (src: string) => {
    setBrokenLogos((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <section
      id="marquee"
      ref={sectionRef}
      className="relative py-16 md:py-20 bg-obsidian border-t border-white/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="marquee-entrance section-reveal-item flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <span className="font-mono text-[11px] tracking-[0.18em] text-neutral-400 uppercase">
            CORE TECH STACK
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: "all", label: "ALL STACK" },
                { key: "web", label: "WEB & BACKEND" },
                { key: "data-gis", label: "DATA & WEBGIS" },
              ] as const
            ).map((tab) => {
              const isSelected = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setFilter(tab.key);
                    setFilterTick((prev) => prev + 1);
                  }}
                  className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-accent text-white shadow-[0_0_18px_rgba(255,77,0,0.45)]"
                      : "bg-white/[0.04] text-neutral-400 hover:text-amber-300 hover:border-amber-400/50 hover:bg-amber-400/10 hover:shadow-[0_0_14px_rgba(251,191,36,0.28)] border border-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume marquee" : "Pause marquee"}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] hover:bg-amber-400/10 hover:text-amber-300 hover:border-amber-400/50 hover:shadow-[0_0_14px_rgba(251,191,36,0.28)] border border-white/15 font-mono text-[10px] font-bold tracking-[0.14em] text-neutral-300 uppercase transition-all duration-200 cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-3 h-3 text-accent" />
                  <span>PLAY</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3 text-accent" />
                  <span>PAUSE</span>
                </>
              )}
            </button>

            <span className="ml-1 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] text-neutral-400 uppercase">
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  isPaused ? "bg-neutral-500" : "bg-accent animate-pulse"
                }`}
              />
              <span>2022 TO 2026</span>
            </span>
          </div>
        </div>
      </div>

      <div
        key={`top-track-${filter}-${filterTick}`}
        style={{ animation: "trackFadeIn 0.35s ease-out" }}
        className="marquee-entrance section-reveal-item relative z-10 overflow-hidden py-2"
      >
        <div
          style={{
            animation: "marqueeLeft 28s linear infinite",
            animationPlayState: isPaused ? "paused" : "running",
          }}
          className="flex w-max gap-4 px-6"
        >
          {topRowItems.map((tile, i) => {
            const isDataOrGis = tile.group === "data-gis";
            const useFallback = brokenLogos[tile.logoSrc];
            return (
              <div
                key={`top-${tile.id}-${i}`}
                className="w-56 sm:w-64 shrink-0 rounded-2xl bg-[#141414]/90 border border-white/10 hover:border-amber-400/40 transition-colors p-5 flex flex-col items-center justify-center gap-3"
              >
                <span
                  className={`relative self-end -mt-2 -mr-1 font-mono text-[9px] font-bold tracking-[0.14em] uppercase px-2.5 py-0.5 rounded-full overflow-hidden ${
                    isDataOrGis
                      ? "bg-amber-400/10 text-amber-300"
                      : "bg-white/[0.04] text-neutral-300"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      animation: `halfBadgeSweep 3.2s ease-in-out ${
                        (i % 4) * 0.35
                      }s infinite`,
                    }}
                    className="pointer-events-none absolute top-0 right-0 w-1/2 h-1/2 rounded-tr-full border-t border-r border-amber-300/80"
                  />
                  <span className="relative z-10">{tile.badgeText}</span>
                </span>

                <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/10 p-2 flex items-center justify-center overflow-hidden">
                  {!useFallback ? (
                    <img
                      src={tile.logoSrc}
                      alt={tile.label}
                      onError={() => handleLogoError(tile.logoSrc)}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    renderFallbackIcon(tile.iconType, tile.accentClass)
                  )}
                </div>

                <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-neutral-200 uppercase text-center">
                  {tile.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div
        key={`bottom-track-${filter}-${filterTick}`}
        style={{ animation: "trackFadeIn 0.35s ease-out" }}
        className="marquee-entrance section-reveal-item relative z-10 overflow-hidden py-2 mt-2"
      >
        <div
          style={{
            animation: "marqueeRight 32s linear infinite",
            animationPlayState: isPaused ? "paused" : "running",
          }}
          className="flex w-max gap-4 px-6"
        >
          {bottomRowItems.map((tile, i) => {
            const isDataOrGis = tile.group === "data-gis";
            const useFallback = brokenLogos[tile.logoSrc];
            return (
              <div
                key={`bottom-${tile.id}-${i}`}
                className="w-56 sm:w-64 shrink-0 rounded-2xl bg-[#141414]/90 border border-white/10 hover:border-amber-400/40 transition-colors p-5 flex flex-col items-center justify-center gap-3"
              >
                <span
                  className={`relative self-end -mt-2 -mr-1 font-mono text-[9px] font-bold tracking-[0.14em] uppercase px-2.5 py-0.5 rounded-full overflow-hidden ${
                    isDataOrGis
                      ? "bg-amber-400/10 text-amber-300"
                      : "bg-white/[0.04] text-neutral-300"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      animation: `halfBadgeSweep 3.2s ease-in-out ${
                        (i % 4) * 0.35
                      }s infinite`,
                    }}
                    className="pointer-events-none absolute top-0 right-0 w-1/2 h-1/2 rounded-tr-full border-t border-r border-amber-300/80"
                  />
                  <span className="relative z-10">{tile.badgeText}</span>
                </span>

                <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/10 p-2 flex items-center justify-center overflow-hidden">
                  {!useFallback ? (
                    <img
                      src={tile.logoSrc}
                      alt={tile.label}
                      onError={() => handleLogoError(tile.logoSrc)}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    renderFallbackIcon(tile.iconType, tile.accentClass)
                  )}
                </div>

                <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-neutral-200 uppercase text-center">
                  {tile.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes marqueeLeft {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-33.333%, 0, 0);
          }
        }

        @keyframes marqueeRight {
          0% {
            transform: translate3d(-33.333%, 0, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes trackFadeIn {
          0% {
            opacity: 0.4;
            transform: translateY(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes halfBadgeSweep {
          0%,
          100% {
            opacity: 0.35;
            transform: scale(0.96);
          }
          50% {
            opacity: 1;
            transform: scale(1.04);
          }
        }
      `}</style>
    </section>
  );
}