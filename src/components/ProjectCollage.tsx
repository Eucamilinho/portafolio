"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { PROJECTS, Project } from "@/config/projects";
import { SITE_CONFIG } from "@/config/site";

const CATEGORIES = ["Todos", "Desarrollo", "Diseño", "Experimentos"] as const;
type FilterCategory = (typeof CATEGORIES)[number];

const CATEGORY_THEMES: Record<
  string,
  {
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    dotColor: string;
    hoverBorder: string;
    ambientGlow: string;
  }
> = {
  Desarrollo: {
    badgeBg: "bg-sky-500/20",
    badgeText: "text-sky-300",
    badgeBorder: "border-sky-400/40",
    dotColor: "bg-sky-400",
    hoverBorder: "hover:border-sky-400/60",
    ambientGlow: "rgba(56, 189, 248, 0.22)",
  },
  Diseño: {
    badgeBg: "bg-emerald-500/20",
    badgeText: "text-emerald-300",
    badgeBorder: "border-emerald-400/40",
    dotColor: "bg-emerald-400",
    hoverBorder: "hover:border-emerald-400/60",
    ambientGlow: "rgba(52, 211, 153, 0.22)",
  },
  Experimentos: {
    badgeBg: "bg-amber-500/20",
    badgeText: "text-amber-300",
    badgeBorder: "border-amber-400/40",
    dotColor: "bg-amber-400",
    hoverBorder: "hover:border-amber-400/60",
    ambientGlow: "rgba(251, 191, 36, 0.22)",
  },
};

export default function ProjectCollage() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("Todos");

  const categoryCounts: Record<FilterCategory, number> = {
    Todos: PROJECTS.length,
    Desarrollo: PROJECTS.filter((p) => p.category === "Desarrollo").length,
    Diseño: PROJECTS.filter((p) => p.category === "Diseño").length,
    Experimentos: PROJECTS.filter((p) => p.category === "Experimentos").length,
  };

  const filteredProjects =
    activeFilter === "Todos"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      aria-label="Galería de proyectos"
      className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 flex flex-col gap-5 sm:gap-6 scroll-mt-24 sm:scroll-mt-28"
    >
      {/* ─── Section Header + Interactive Filter Tabs ─── */}
      <div className="flex flex-col gap-3.5 pb-4 border-b border-[var(--border-subtle)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-convection text-[17px] sm:text-[19px] font-bold text-[var(--text-primary)] tracking-tight">
              Proyectos & Experimentos
            </span>
            <span className="font-mono text-[10.5px] px-2.5 py-0.5 rounded-full bg-[var(--accent)]/15 text-[var(--accent)] border border-[var(--accent)]/30 font-medium">
              2024 — 2026
            </span>
          </div>

          {/* Counter Badge */}
          <div className="flex items-center gap-2 font-mono text-[11.5px] text-[var(--text-secondary)]">
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
            <span>[ 0{filteredProjects.length + 1} celdas · {activeFilter} ]</span>
          </div>
        </div>

        {/* ─── Interactive Filter Buttons Row ─── */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {CATEGORIES.map((cat) => {
            const isActive = activeFilter === cat;
            const count = categoryCounts[cat];
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-3 py-1.5 rounded-xl font-mono text-[12px] transition-all duration-200 cursor-pointer flex items-center gap-2 select-none border ${
                  isActive
                    ? "bg-[var(--accent)] text-black font-semibold border-[var(--accent)] shadow-[0_0_16px_rgba(57,255,136,0.3)] scale-[1.02]"
                    : "bg-white/5 hover:bg-white/10 text-[var(--text-secondary)] hover:text-white border-white/10 hover:border-white/20"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-black/25 text-black font-bold"
                      : "bg-white/10 text-neutral-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── Compact Responsive Grid (Equal size cells) ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {/* Cell 1 (Top Left): Avatar & Identity Card */}
        <AvatarTileCard />

        {/* Filtered Project Video Cells */}
        {filteredProjects.map((project, index) => (
          <CompactProjectCell
            key={project.id}
            project={project}
            priority={index === 0}
          />
        ))}
      </div>
    </section>
  );
}

// ─── Cell 1: Equal-Sized Avatar & Profile Card ───
function AvatarTileCard() {
  return (
    <article
      className="group relative w-full h-[240px] sm:h-[260px] md:h-[275px] rounded-[20px] sm:rounded-[24px] overflow-hidden 
                 bg-[var(--bg-surface)] border border-[var(--border-subtle)] 
                 hover:border-[var(--accent)]/50 transition-all duration-300 
                 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.45)] 
                 flex flex-col justify-between p-4 sm:p-5"
    >
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(57,255,136,0.12)_0%,transparent_70%)] pointer-events-none" />

      {/* Top Header Row */}
      <div className="relative z-10 flex items-center justify-between w-full">
        <span className="font-mono text-[10.5px] font-medium tracking-wide uppercase px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/15 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          Perfil
        </span>

        <a
          href={`mailto:${SITE_CONFIG.email}`}
          aria-label={`Escribir a ${SITE_CONFIG.email}`}
          title="Enviar correo"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/60 hover:bg-[var(--accent)] text-white hover:text-black border border-white/20 hover:border-transparent flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md"
        >
          <span className="text-[13px] sm:text-[14px] font-bold leading-none select-none">✉</span>
        </a>
      </div>

      {/* Center: Large Hero Pixel-Art Avatar */}
      <div className="relative z-10 flex items-center justify-center my-auto py-1">
        <div className="relative group/avatar cursor-pointer">
          {/* Ambient Glow */}
          <div className="absolute -inset-2 bg-gradient-to-r from-[var(--accent)] to-emerald-400 rounded-3xl blur-lg opacity-35 group-hover/avatar:opacity-65 transition duration-300" />

          <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-black/30 border border-white/10 p-1 flex items-center justify-center shadow-xl transition-transform duration-300 group-hover/avatar:scale-105">
            <Image
              src={SITE_CONFIG.ogImage || "/avatars/avatar-6.png"}
              alt={SITE_CONFIG.name}
              width={160}
              height={160}
              className="w-full h-full object-contain pixelated drop-shadow-xl"
              priority
            />
          </div>
        </div>
      </div>

      {/* Bottom Metadata Block */}
      <div className="relative z-10 flex items-end justify-between gap-2 pt-1">
        <div className="flex flex-col">
          <h3 className="text-[17px] sm:text-[18px] font-bold text-white tracking-tight flex items-center gap-1.5">
            <span>{SITE_CONFIG.name}</span>
            <span
              className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse"
              title="Disponible para proyectos"
            />
          </h3>
          <p className="text-[11.5px] sm:text-[12px] text-neutral-300 line-clamp-1">
            {SITE_CONFIG.role}
          </p>
        </div>

        <span className="font-mono text-[9.5px] sm:text-[10px] px-2 py-0.5 rounded-md bg-[var(--accent)]/15 text-[var(--accent)] border border-[var(--accent)]/30 font-medium shrink-0">
          DISPONIBLE
        </span>
      </div>
    </article>
  );
}

// ─── Project Video Cell Component ───
interface CompactProjectCellProps {
  project: Project;
  priority?: boolean;
}

function CompactProjectCell({ project, priority }: CompactProjectCellProps) {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isExternal = project.href && project.href !== "#";
  const isMobile = project.device === "mobile";
  const categoryBadge = project.category || "Desarrollo";
  const theme =
    CATEGORY_THEMES[project.category] || CATEGORY_THEMES["Desarrollo"];

  useEffect(() => {
    const cardEl = cardRef.current;
    const videoEl = videoRef.current;
    if (!cardEl || !videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoEl.play().catch(() => {});
          } else {
            videoEl.pause();
          }
        });
      },
      { rootMargin: "120px" }
    );

    observer.observe(cardEl);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      className={`group relative w-full h-[240px] sm:h-[260px] md:h-[275px] rounded-[20px] sm:rounded-[24px] overflow-hidden 
                 bg-[var(--bg-surface)] border border-[var(--border-subtle)] 
                 hover:border-[var(--accent)]/50 ${theme.hoverBorder} transition-all duration-300 
                 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.45)] 
                 flex flex-col justify-between`}
    >
      {/* Background Media Container */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-black/50 flex items-center justify-center">
        {isMobile ? (
          <>
            {/* Ambient Radial Glow (differentiated per category) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(circle at center, ${theme.ambientGlow} 0%, transparent 75%)`,
              }}
            />

            {/* Centered Floating Smartphone Frame */}
            <div className="relative h-[82%] aspect-[9/19] rounded-[20px] overflow-hidden shadow-2xl border-2 border-neutral-700 bg-black z-10 transition-transform duration-500 group-hover:scale-[1.04]">
              {/* Dynamic Island */}
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-10 h-2 bg-black rounded-full z-20 flex items-center justify-end px-1">
                <span className="w-1 h-1 rounded-full bg-[#27272a]" />
              </div>
              <video
                ref={videoRef}
                src={project.thumbnail}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
            </div>
          </>
        ) : (
          <video
            ref={videoRef}
            src={project.thumbnail}
            autoPlay
            muted
            loop
            playsInline
            preload={priority ? "auto" : "metadata"}
            className="w-full h-full object-cover scale-[1.01] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        )}

        {/* Dynamic Dark Gradient Overlays for High Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/35 to-black/20 pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20 pointer-events-none z-10" />
      </div>

      {/* Top Header Row: Category Badge + External Link Action */}
      <div className="relative z-20 flex items-center justify-between p-3.5 sm:p-4">
        <span
          className={`font-mono text-[10.5px] font-semibold tracking-wide uppercase px-2.5 py-0.5 rounded-full backdrop-blur-md border flex items-center gap-1.5 shadow-sm ${theme.badgeBg} ${theme.badgeText} ${theme.badgeBorder}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${theme.dotColor}`} />
          {categoryBadge}
        </span>

        {isExternal ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visitar ${project.title}`}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/60 hover:bg-[var(--accent)] text-white hover:text-black border border-white/20 hover:border-transparent flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md"
          >
            <span className="text-[13px] sm:text-[14px] font-bold leading-none select-none">↗</span>
          </a>
        ) : (
          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-neutral-300 border border-white/10">
            Mobile App
          </span>
        )}
      </div>

      {/* Bottom Content: Typographic Metadata Block */}
      <div className="relative z-20 p-3.5 sm:p-4 flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5">
          {isExternal ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[17px] sm:text-[18px] font-bold text-white hover:text-[var(--accent)] transition-colors tracking-tight flex items-center gap-1"
            >
              <span>{project.title}</span>
              <span className="text-[12px] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                ↗
              </span>
            </a>
          ) : (
            <h3 className="text-[17px] sm:text-[18px] font-bold text-white tracking-tight">
              {project.title}
            </h3>
          )}
        </div>

        <p className="text-[12px] sm:text-[12.5px] text-neutral-300 leading-snug line-clamp-1">
          {project.description}
        </p>

        {/* Technology Tag Pills */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-white/10 backdrop-blur-md text-neutral-200 border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
