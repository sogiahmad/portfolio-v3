"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Code2,
  Shield,
  BarChart3,
  Camera,
  CheckCircle2,
  MapPin,
  Filter,
  X,
} from "lucide-react";
import { EXPERIENCE_DATA, ExperienceItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

type ExperienceFilter = "all" | "work" | "leadership" | "community";

function matchesFilter(item: ExperienceItem, filter: ExperienceFilter): boolean {
  if (filter === "all") return true;
  const chapter = item.chapter.toUpperCase();
  if (filter === "work") return chapter.includes("WORK");
  if (filter === "community") return chapter.includes("DEVELOPER");
  return (
    chapter.includes("SENATE") ||
    chapter.includes("LEADERSHIP") ||
    chapter.includes("OPERATIONS")
  );
}

export default function ExperienceShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [modalItem, setModalItem] = useState<ExperienceItem | null>(null);

  const filteredItems = EXPERIENCE_DATA.filter((item) =>
    matchesFilter(item, activeFilter)
  );
  const displayList = filteredItems.length > 0 ? filteredItems : EXPERIENCE_DATA;
  const safeIndex = Math.min(activeIndex, displayList.length - 1);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".exp-entrance", {
        y: 38,
        opacity: 0,
        duration: 0.78,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play reverse play reverse",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isPaused || modalItem !== null || displayList.length <= 1) {
      return;
    }
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % displayList.length);
    }, 4200);
    return () => window.clearInterval(interval);
  }, [isPaused, modalItem, displayList.length]);

  useEffect(() => {
    if (!modalItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.setAttribute("data-modal-open", "true");
    window.dispatchEvent(new Event("lenis:stop"));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.removeAttribute("data-modal-open");
      window.dispatchEvent(new Event("lenis:start"));
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalItem]);

  const handleFilterChange = (nextFilter: ExperienceFilter) => {
    setActiveFilter(nextFilter);
    setActiveIndex(0);
  };

  const current = displayList[safeIndex];
  const hasValidImage = Boolean(current.image && !failedImages[current.id]);
  const progressPercent = ((safeIndex + 1) / displayList.length) * 100;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-curve -mt-8 relative z-30 py-20 md:py-24 px-6 md:px-12 bg-obsidian text-[#F2EFE9] border-t border-white/10 shadow-[0_-25px_60px_rgba(0,0,0,0.8)] overflow-x-clip"
    >
      {/* Grid Teknis Halus Tema Hitam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 max-w-[1340px] mx-auto">
        {/* Top Statement Header */}
        <div className="exp-entrance section-reveal-item flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-amber-400 uppercase mb-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span>EXPERIENCE · JAKARTA TIMUR &amp; UIN JAKARTA</span>
              </div>
              <h2 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#F2EFE9] tracking-tight leading-[1.1] max-w-xl">
                Shipped from years of{" "}
                <span className="text-amber-400">curiosity</span>, code &amp;{" "}
                <span className="text-accent">leadership</span>.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/15 flex items-center justify-center text-amber-300 transition-transform duration-300 hover:-translate-y-0.5">
                <Code2 className="w-4 h-4" />
              </span>
              <span className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/15 flex items-center justify-center text-neutral-300 transition-transform duration-300 hover:-translate-y-0.5">
                <Shield className="w-4 h-4" />
              </span>
              <span className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/15 flex items-center justify-center text-neutral-300 transition-transform duration-300 hover:-translate-y-0.5">
                <BarChart3 className="w-4 h-4" />
              </span>
            </div>
          </div>

          <div className="lg:text-right">
            <p className="font-sans font-bold text-[10px] tracking-[0.18em] text-neutral-400 uppercase leading-relaxed">
              WE DON&apos;T JUST WRITE CODE
              <br />
              WE ENGINEER RELIABLE SYSTEMS
            </p>
            <div className="mt-2.5 flex flex-wrap lg:justify-end gap-2">
              {["SECURE", "DATA-DRIVEN", "LEADERSHIP"].map((pill, i) => (
                <span
                  key={pill}
                  className={`font-sans font-bold text-[10px] tracking-[0.14em] px-3 py-1 rounded-full border transition-colors ${
                    i === 0
                      ? "border-amber-400/35 text-amber-300 bg-amber-400/10"
                      : "border-white/15 text-neutral-300 bg-white/[0.02]"
                  }`}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Bar + Live Index Counter */}
        <div className="exp-entrance section-reveal-item mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-neutral-300 uppercase">
            <Filter className="w-3.5 h-3.5 text-accent" />
            <span>FILTER TRACK RECORD ({displayList.length})</span>
            <span className="text-amber-400 font-bold">
              · 0{safeIndex + 1} / 0{displayList.length}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: "all", label: "All Entries" },
                { key: "work", label: "Work Internships" },
                { key: "leadership", label: "Senate & Events" },
                { key: "community", label: "GDGOC Community" },
              ] as const
            ).map((tab) => {
              const selected = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleFilterChange(tab.key)}
                  className={`px-3.5 py-1.5 rounded-full font-sans font-bold text-[10px] tracking-[0.12em] uppercase transition-all duration-200 cursor-pointer ${
                    selected
                      ? "bg-amber-400 text-obsidian shadow-[0_0_16px_rgba(251,191,36,0.28)]"
                      : "bg-[#141414] text-neutral-300 hover:text-amber-300 border border-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* SPOTLIGHT CARD + NUMBERED LIST */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="exp-entrance section-reveal-item mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                {displayList.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Select ${item.title}`}
                    onClick={() => {
                      setActiveIndex(idx);
                      setIsPaused(true);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === safeIndex
                        ? "w-8 bg-accent"
                        : "w-2 bg-white/25 hover:bg-amber-300/60"
                    }`}
                  />
                ))}
              </div>

              <div
                onClick={() => setModalItem(current)}
                className="relative rounded-2xl bg-[#141414] border border-white/[0.12] hover:border-amber-400/40 p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-colors duration-300 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10 font-mono text-[10px] tracking-[0.16em] text-neutral-400 uppercase">
                  <span className="inline-flex items-center gap-2 font-bold text-amber-400">
                    <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                    <span>
                      0{safeIndex + 1} · {current.chapter}
                    </span>
                  </span>
                  <span className="text-neutral-300">{current.period}</span>
                </div>

                {hasValidImage ? (
                  <div className="relative rounded-xl overflow-hidden border border-white/10 mb-4 bg-black select-none group/img">
                    <div className="masking-tape w-14 h-3.5 absolute top-2 left-4 -rotate-3 opacity-80 z-10 pointer-events-none" />
                    <img
                      src={current.image}
                      alt={current.slotLabel || current.title}
                      draggable={false}
                      onDragStart={(e) => e.preventDefault()}
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [current.id]: true,
                        }))
                      }
                      className="w-full h-44 sm:h-48 object-cover block transition-transform duration-500 group-hover/img:scale-[1.03] select-none pointer-events-none"
                    />
                  </div>
                ) : (
                  <div className="h-44 sm:h-48 rounded-xl bg-white/[0.03] border border-dashed border-white/15 flex flex-col items-center justify-center p-4 text-center mb-4">
                    <Camera className="w-7 h-7 text-amber-400/75 mb-1.5" />
                    <span className="font-sans text-[10px] font-bold tracking-wider text-neutral-200 uppercase">
                      {current.slotLabel}
                    </span>
                    <span className="font-mono text-[9px] text-neutral-500 mt-0.5">
                      Empty slot — add photo later
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-neutral-400">
                    <MapPin className="w-3 h-3 text-accent" />
                    {current.location}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-accent/15 border border-accent/35 text-accent font-mono text-[9px] font-extrabold tracking-[0.12em] uppercase">
                    {current.badge}
                  </span>
                </div>

                <h3 className="mt-2.5 font-sans font-extrabold text-lg sm:text-xl text-white leading-snug">
                  {current.role}
                </h3>
                <p className="mt-1.5 font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {current.summary}
                </p>

                <div className="mt-4 pt-3.5 border-t border-white/10 flex items-start gap-2 font-sans font-bold text-xs text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  <span>{current.metrics}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-2.5 font-sans font-bold text-[10px] tracking-[0.18em] text-neutral-500 uppercase">
                <span>DESIGN WITH INTENT. BUILD WITH SOUL.</span>
                <span className="text-amber-400">
                  0{safeIndex + 1} / 0{displayList.length}
                </span>
              </div>
              <div className="w-full h-0.5 bg-white/10 rounded-full overflow-hidden mb-1">
                <div
                  style={{ width: `${progressPercent}%` }}
                  className="h-full bg-gradient-to-r from-amber-400 to-accent transition-all duration-300"
                />
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-between divide-y divide-white/10 border-b border-white/10">
              {displayList.map((item, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => {
                      setActiveIndex(idx);
                      setIsPaused(true);
                    }}
                    onClick={() => {
                      setActiveIndex(idx);
                      setIsPaused(true);
                    }}
                    className={`w-full text-left py-2.5 sm:py-3 px-3 flex items-center justify-between gap-4 transition-all duration-200 group cursor-pointer ${
                      isActive
                        ? "bg-white/[0.04] border-l-2 border-accent"
                        : "hover:bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`font-display text-2xl sm:text-3xl leading-none shrink-0 transition-colors duration-200 ${
                          isActive
                            ? "text-amber-400"
                            : "text-neutral-600 group-hover:text-amber-300/75"
                        }`}
                      >
                        0{idx + 1}
                      </span>

                      <div className="min-w-0">
                        <span
                          className={`block font-sans font-bold text-[9px] sm:text-[10px] tracking-[0.16em] uppercase mb-0.5 transition-colors ${
                            isActive ? "text-accent" : "text-neutral-500"
                          }`}
                        >
                          {item.chapter} ({item.period})
                        </span>
                        <span
                          className={`font-sans font-extrabold text-base sm:text-xl md:text-2xl tracking-tight leading-tight transition-all duration-200 truncate block ${
                            isActive
                              ? "text-white translate-x-1.5"
                              : "text-neutral-500 group-hover:text-neutral-200"
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 transition-all duration-200 ${
                        isActive
                          ? "opacity-100 text-accent translate-x-0"
                          : "opacity-0 -translate-x-2 text-neutral-500"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {modalItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setModalItem(null)}
          onWheel={(e) => e.stopPropagation()}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-hidden"
        >
          <div
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-3xl bg-[#161616] border border-white/15 p-6 sm:p-8 text-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setModalItem(null)}
              aria-label="Close detail"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.06] hover:bg-accent flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="font-mono text-[10px] tracking-[0.16em] text-amber-400 uppercase">
              {modalItem.chapter} · {modalItem.period}
            </span>
            <h3 className="mt-1.5 font-sans font-extrabold text-xl sm:text-2xl text-white">
              {modalItem.title}
            </h3>
            <p className="font-sans font-bold text-xs text-accent mt-0.5">
              {modalItem.role} · {modalItem.location}
            </p>
            <p className="mt-4 font-sans text-sm text-neutral-300 leading-relaxed">
              {modalItem.summary}
            </p>
            <div className="mt-4 pt-4 border-t border-white/10 flex items-start gap-2 font-sans font-bold text-xs text-emerald-400">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
              <span>{modalItem.metrics}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}