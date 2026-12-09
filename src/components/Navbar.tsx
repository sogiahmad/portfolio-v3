"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { PROFILE_DATA } from "@/data/portfolio";

type NavItem =
  | {
      type: "link";
      label: string;
      href: string;
      id: string;
    }
  | {
      type: "dropdown";
      label: string;
      id: string;
      items: { label: string; href: string; id: string }[];
    };

const NAV_ITEMS: NavItem[] = [
  { type: "link", label: "HOME", href: "#top", id: "top" },
  {
    type: "dropdown",
    label: "TECH",
    id: "tech",
    items: [
      { label: "TECH STACK", href: "#marquee", id: "marquee" },
      { label: "CERTIFICATIONS", href: "#certifications", id: "certifications" },
    ],
  },
  { type: "link", label: "ABOUT", href: "#about", id: "about" },
  { type: "link", label: "SERVICES", href: "#services", id: "services" },
  { type: "link", label: "PROJECT", href: "#projects", id: "projects" },
  { type: "link", label: "EXPERIENCE", href: "#experience", id: "experience" },
  { type: "link", label: "CONTACT", href: "#contact", id: "contact" },
];

const SCROLL_TARGET_IDS = [
  "top",
  "marquee",
  "certifications",
  "about",
  "services",
  "projects",
  "experience",
  "contact",
];

const TOP_SNOW_DROPS = [
  { left: "22%", delay: "0s", size: "w-[2px] h-1.5" },
  { left: "34%", delay: "0.22s", size: "w-[2.5px] h-2" },
  { left: "48%", delay: "0.1s", size: "w-[2px] h-2" },
  { left: "62%", delay: "0.34s", size: "w-[2.5px] h-1.5" },
  { left: "75%", delay: "0.18s", size: "w-[2px] h-2" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("top");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [techDropdownOpen, setTechDropdownOpen] = useState<boolean>(false);
  const [mobileTechOpen, setMobileTechOpen] = useState<boolean>(false);
  const [navTextVisible, setNavTextVisible] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const manualClickTimerRef = useRef<number | null>(null);
  const isManualSelectingRef = useRef<boolean>(false);
  const dropdownContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const syncModalState = () => {
      const open = root.getAttribute("data-modal-open") === "true";
      setIsModalOpen(open);
      if (open) {
        setTechDropdownOpen(false);
        setMobileOpen(false);
      }
    };

    syncModalState();
    const observer = new MutationObserver(syncModalState);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-modal-open"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const showTimer = window.setTimeout(() => {
      setNavTextVisible(true);
    }, 750);

    return () => {
      window.clearTimeout(showTimer);
      if (manualClickTimerRef.current) {
        window.clearTimeout(manualClickTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(event.target as Node)
      ) {
        setTechDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setTechDropdownOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      setScrollProgress(ratio * 100);

      if (isManualSelectingRef.current) return;

      if (y < 120) {
        setActiveId("top");
        return;
      }

      const currentPos = y + 180;
      let matched = "top";
      for (const id of SCROLL_TARGET_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= currentPos) {
          matched = id;
        }
      }
      setActiveId(matched);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setTechDropdownOpen(false);
    setMobileOpen(false);
    isManualSelectingRef.current = true;
    if (manualClickTimerRef.current) {
      window.clearTimeout(manualClickTimerRef.current);
    }
    manualClickTimerRef.current = window.setTimeout(() => {
      isManualSelectingRef.current = false;
    }, 900);
  };

  const brandLabel = (PROFILE_DATA.brand || "SYAUQI").toUpperCase();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-all duration-300 ${
        isModalOpen ? "opacity-0 pointer-events-none" : "opacity-100"
      } ${
        isScrolled
          ? "bg-obsidian/95 border-b border-white/[0.12] shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
          : "bg-obsidian/80 border-b border-white/[0.06]"
      }`}
    >
      <div
        className={`max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between transition-[height] duration-300 ${
          isScrolled ? "h-14 md:h-[68px]" : "h-16 md:h-20"
        }`}
      >
        {/* Brand Text Only + Border 1/9 (1.8px) + Warna Hidup + 5 Tetesan Jatuh */}
        <a
          href="#top"
          onClick={() => {
            handleNavClick("top");
          }}
          className={`relative px-3.5 py-1.5 font-display text-base md:text-lg tracking-[0.04em] text-white inline-flex items-center group transition-all duration-700 ease-out ${
            navTextVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 116 40"
            className="pointer-events-none absolute -inset-x-1 -inset-y-0.5 w-[calc(100%+8px)] h-[calc(100%+4px)] overflow-visible"
          >
            <rect
              x="2"
              y="2"
              width="112"
              height="36"
              rx="18"
              pathLength={270}
              fill="none"
              stroke="url(#brandThemeOneNinthGrad)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="30 240"
              style={{
                animation:
                  "slowWaterContourFlow 8.4s linear infinite, brandThemeColorShift 5.5s ease-in-out infinite",
              }}
              className="opacity-95 group-hover:opacity-100 transition-opacity duration-300"
            />
            <defs>
              <linearGradient
                id="brandThemeOneNinthGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="45%" stopColor="#FF4D00" />
                <stop offset="80%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
            </defs>
          </svg>

          {/* 5 tetesan jatuh saat border melintas di sisi atas */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 top-0.5 h-9 overflow-visible"
          >
            {TOP_SNOW_DROPS.map((drop, idx) => (
              <span
                key={idx}
                style={{
                  left: drop.left,
                  animation: `topSnowDropletFall 8.4s linear ${drop.delay} infinite, brandThemeColorShift 5.5s ease-in-out infinite`,
                }}
                className={`absolute top-0 ${drop.size} rounded-full bg-gradient-to-b from-amber-200 via-amber-400 to-accent shadow-[0_0_6px_rgba(251,191,36,0.85)]`}
              />
            ))}
          </span>

          <span className="relative z-10 inline-flex items-start">
            <span>{brandLabel}</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent ml-0.5 mt-0.5 transition-transform duration-300 group-hover:scale-125" />
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-6 lg:gap-7 transition-all duration-700 delay-100 ease-out ${
            navTextVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            if (item.type === "dropdown") {
              const isTechActive =
                activeId === "marquee" || activeId === "certifications";
              return (
                <div
                  key={item.label}
                  ref={dropdownContainerRef}
                  className="relative"
                >
                  <button
                    type="button"
                    aria-expanded={techDropdownOpen}
                    aria-haspopup="menu"
                    onClick={() => setTechDropdownOpen((prev) => !prev)}
                    className={`group/link relative py-1 inline-flex items-center gap-1 font-sans font-bold text-[11px] lg:text-xs tracking-[0.14em] uppercase cursor-pointer transition-all duration-300 hover:-translate-y-[1px] ${
                      isTechActive || techDropdownOpen
                        ? "text-amber-300"
                        : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        techDropdownOpen ? "rotate-180 text-amber-300" : ""
                      }`}
                    />
                    <span
                      className={`pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[2px] overflow-hidden rounded-full transition-transform duration-300 origin-left ${
                        isTechActive || techDropdownOpen
                          ? "scale-x-100"
                          : "scale-x-0 group-hover/link:scale-x-100"
                      }`}
                    >
                      <span
                        style={{
                          animation: "themeRippleFlow 1.9s linear infinite",
                          background:
                            "linear-gradient(90deg, #FF4D00 0%, #FBBF24 45%, #FF8A00 75%, #FF4D00 100%)",
                          backgroundSize: "200% 100%",
                        }}
                        className="block w-full h-full"
                      />
                    </span>
                  </button>

                  {techDropdownOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 mt-2.5 w-48 rounded-xl bg-[#151515]/95 backdrop-blur-md border border-white/15 shadow-[0_14px_34px_rgba(0,0,0,0.65)] py-1.5 z-50"
                    >
                      {item.items.map((sub) => {
                        const isSubActive = activeId === sub.id;
                        return (
                          <a
                            key={sub.id}
                            role="menuitem"
                            href={sub.href}
                            onClick={() => handleNavClick(sub.id)}
                            className={`flex items-center justify-between px-4 py-2 font-mono text-[11px] font-bold tracking-[0.12em] uppercase transition-colors ${
                              isSubActive
                                ? "text-amber-300 bg-white/[0.06]"
                                : "text-neutral-300 hover:text-white hover:bg-white/[0.05]"
                            }`}
                          >
                            <span>{sub.label}</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-accent/80" />
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            const isActive = activeId === item.id;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`group/link relative py-1 font-sans font-bold text-[11px] lg:text-xs tracking-[0.14em] uppercase transition-all duration-300 hover:-translate-y-[1px] ${
                  isActive
                    ? "text-amber-300"
                    : "text-neutral-300 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[2px] overflow-hidden rounded-full transition-transform duration-300 origin-left ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover/link:scale-x-100"
                  }`}
                >
                  <span
                    style={{
                      animation: "themeRippleFlow 1.9s linear infinite",
                      background:
                        "linear-gradient(90deg, #FF4D00 0%, #FBBF24 45%, #FF8A00 75%, #FF4D00 100%)",
                      backgroundSize: "200% 100%",
                    }}
                    className="block w-full h-full"
                  />
                </span>
              </a>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 text-neutral-200 hover:text-white cursor-pointer transition-opacity duration-700 ${
            navTextVisible ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {mobileOpen ? (
            <X className="w-4 h-4" />
          ) : (
            <Menu className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden bg-[#121212] transition-all duration-300 ease-out ${
          mobileOpen
            ? "max-h-96 opacity-100 border-t border-white/10"
            : "max-h-0 opacity-0 border-t border-transparent pointer-events-none"
        }`}
      >
        <div className="px-6 py-4 flex flex-col divide-y divide-white/[0.06]">
          {NAV_ITEMS.map((item) => {
            if (item.type === "dropdown") {
              return (
                <div key={item.label} className="py-2">
                  <button
                    type="button"
                    aria-expanded={mobileTechOpen}
                    onClick={() => setMobileTechOpen((prev) => !prev)}
                    className="w-full py-1 flex items-center justify-between font-sans font-bold text-xs tracking-[0.14em] text-neutral-200 hover:text-accent uppercase cursor-pointer transition-colors"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileTechOpen ? "rotate-180 text-amber-300" : ""
                      }`}
                    />
                  </button>
                  {mobileTechOpen && (
                    <div className="mt-1.5 pl-3 flex flex-col gap-1 border-l border-white/15">
                      {item.items.map((sub) => (
                        <a
                          key={sub.id}
                          href={sub.href}
                          onClick={() => handleNavClick(sub.id)}
                          className="py-1.5 font-mono text-[11px] tracking-[0.12em] text-neutral-300 hover:text-amber-300 uppercase transition-colors"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className="py-2.5 font-sans font-bold text-xs tracking-[0.14em] text-neutral-200 hover:text-accent uppercase transition-colors"
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>

      {/* Scroll Progress Line */}
      <div className="w-full h-[2px] bg-white/[0.04]">
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-accent via-amber-400 to-accent transition-[width] duration-150"
        />
      </div>

      <style jsx>{`
        @keyframes slowWaterContourFlow {
          from {
            stroke-dashoffset: 0;
          }
          to {
            stroke-dashoffset: -270;
          }
        }

        @keyframes brandThemeColorShift {
          0%,
          100% {
            filter: hue-rotate(0deg) saturate(1.15) brightness(1.04);
          }
          35% {
            filter: hue-rotate(-14deg) saturate(1.35) brightness(1.14);
          }
          70% {
            filter: hue-rotate(16deg) saturate(1.25) brightness(1.1);
          }
        }

        @keyframes topSnowDropletFall {
          0%,
          64% {
            transform: translateY(0px) scale(0.75);
            opacity: 0;
          }
          70% {
            transform: translateY(2px) scale(1);
            opacity: 0.95;
          }
          86% {
            transform: translateY(16px) scale(0.95);
            opacity: 0.6;
          }
          93%,
          100% {
            transform: translateY(22px) scale(0.6);
            opacity: 0;
          }
        }

        @keyframes themeRippleFlow {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 200% 50%;
          }
        }
      `}</style>
    </header>
  );
}