"use client";

import { useState, useEffect, useCallback, useMemo, useRef, TouchEvent } from "react";
import { PROJECTS, Project, TabCategory } from "@/config/projects";
import { useUiSound } from "@/components/library/useUiSound";
import ProjectDetail from "@/components/library/ProjectDetail";
import XboxHeader from "./XboxHeader";
import XboxHeroTile from "./XboxHeroTile";
import XboxTileGrid from "./XboxTileGrid";
import XboxBottomTiles from "./XboxBottomTiles";

const CATEGORIES: TabCategory[] = [
  "Destacados",
  "Todos",
  "Desarrollo",
  "Diseño",
  "Experimentos",
];

export default function XboxDashboard() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isSectionVisible, setIsSectionVisible] = useState(false);

  const [activeCategory, setActiveCategory] = useState<TabCategory>("Destacados");
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailProject, setDetailProject] = useState<Project | null>(null);

  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const {
    isEnabled: isSoundEnabled,
    toggleSound,
    playNavigate,
    playSelect,
    playOpen,
    playBack,
  } = useUiSound();

  // Compute counts per category
  const counts = useMemo(() => {
    const map: Record<TabCategory, number> = {
      Destacados: 0,
      Todos: PROJECTS.length,
      Desarrollo: 0,
      Diseño: 0,
      Experimentos: 0,
    };
    PROJECTS.forEach((p) => {
      if (p.featured) map.Destacados++;
      if (p.category === "Desarrollo") map.Desarrollo++;
      if (p.category === "Diseño") map.Diseño++;
      if (p.category === "Experimentos") map.Experimentos++;
    });
    return map;
  }, []);

  // Filter projects by active category
  const filteredProjects = useMemo(() => {
    if (activeCategory === "Destacados") {
      return PROJECTS.filter((p) => p.featured);
    }
    if (activeCategory === "Todos") {
      return PROJECTS;
    }
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const total = filteredProjects.length;
  // Ensure valid active index
  const safeIndex = activeIndex >= total ? 0 : activeIndex;
  const currentProject = filteredProjects[safeIndex] ?? filteredProjects[0];

  // IntersectionObserver to enable keyboard control only when section is in viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionVisible(entry.isIntersecting && entry.intersectionRatio > 0.15);
      },
      { threshold: [0, 0.15, 0.3] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Switch category
  const handleSelectCategory = useCallback(
    (cat: TabCategory) => {
      if (cat === activeCategory) return;
      playNavigate();
      setActiveCategory(cat);
      setActiveIndex(0);
    },
    [activeCategory, playNavigate]
  );

  // Navigate projects
  const goToNext = useCallback(() => {
    if (total <= 1) return;
    playNavigate();
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total, playNavigate]);

  const goToPrev = useCallback(() => {
    if (total <= 1) return;
    playNavigate();
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total, playNavigate]);

  const handleSelectTile = useCallback(
    (index: number) => {
      playSelect();
      setActiveIndex(index);
    },
    [playSelect]
  );

  const handleOpenLive = useCallback((proj: Project) => {
    if (proj.projectUrl && proj.projectUrl !== "#") {
      window.open(proj.projectUrl, "_blank", "noopener,noreferrer");
    }
  }, []);

  const handleOpenDetail = useCallback(
    (proj: Project) => {
      playOpen();
      setDetailProject(proj);
    },
    [playOpen]
  );

  const handleCloseDetail = useCallback(() => {
    playBack();
    setDetailProject(null);
  }, [playBack]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (detailProject !== null) {
        if (e.key === "Escape") {
          handleCloseDetail();
        }
        return;
      }

      if (!isSectionVisible) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrev();
      } else if (e.key === "Enter" && currentProject) {
        e.preventDefault();
        handleOpenDetail(currentProject);
      } else if (e.key === " " && currentProject) {
        e.preventDefault();
        handleOpenLive(currentProject);
      } else if (e.key === "q" || e.key === "Q") {
        e.preventDefault();
        const currIdx = CATEGORIES.indexOf(activeCategory);
        const prevCat = CATEGORIES[(currIdx - 1 + CATEGORIES.length) % CATEGORIES.length];
        handleSelectCategory(prevCat);
      } else if (e.key === "e" || e.key === "E") {
        e.preventDefault();
        const currIdx = CATEGORIES.indexOf(activeCategory);
        const nextCat = CATEGORIES[(currIdx + 1) % CATEGORIES.length];
        handleSelectCategory(nextCat);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    isSectionVisible,
    detailProject,
    currentProject,
    activeCategory,
    handleSelectCategory,
    goToNext,
    goToPrev,
    handleOpenDetail,
    handleCloseDetail,
    handleOpenLive,
  ]);

  // Touch Swipe for Mobile
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
    setTouchStartX(null);
  };

  const isCurrentVideo = currentProject?.cover?.endsWith(".mp4");

  return (
    <section
      ref={sectionRef}
      id="projects"
      role="region"
      aria-label="Xbox One Dashboard de Proyectos"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden select-none py-4 sm:py-6 px-3 sm:px-6 md:px-10 rounded-[32px] sm:rounded-[44px] shadow-[0_20px_60px_rgba(0,0,0,0.4),0_-20px_50px_rgba(0,0,0,0.3)] text-white transition-colors duration-500"
      style={{
        background: "var(--nxe-bg, #0c0e12)",
      }}
    >
      {/* ─── Dynamic Fullscreen Background (Inspired by Xbox One Dashboard) ─── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {isCurrentVideo && currentProject?.cover ? (
          <video
            key={currentProject.id}
            src={currentProject.cover}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover scale-110 filter blur-[20px] opacity-25 dark:opacity-30 transition-opacity duration-700"
          />
        ) : currentProject?.cover ? (
          <div
            key={currentProject.id}
            className="w-full h-full bg-cover bg-center filter blur-[20px] opacity-25 dark:opacity-30 transition-opacity duration-700"
            style={{ backgroundImage: `url(${currentProject.cover})` }}
          />
        ) : null}

        {/* Ambient Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-[#0a0c10]/80 to-[#0a0c10]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.75)_100%)]" />
      </div>

      {/* ─── Top Xbox Guide Header (Gamertag, Tabs, Clock, SFX) ─── */}
      <div className="relative z-20 w-full mb-3 sm:mb-4 shrink-0">
        <XboxHeader
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          counts={counts}
          isSoundEnabled={isSoundEnabled}
          onToggleSound={toggleSound}
        />
      </div>

      {/* ─── Main Xbox One Dashboard Grid Stage ─── */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex-1 flex flex-col justify-center gap-4 sm:gap-6 my-auto">
        {currentProject ? (
          <>
            {/* Row 1: Prominent Hero Tile */}
            <div className="w-full">
              <XboxHeroTile
                project={currentProject}
                onOpenLive={handleOpenLive}
                onOpenDetail={handleOpenDetail}
              />
            </div>

            {/* Row 2: Recent Projects Tiles Grid */}
            <div className="w-full">
              <XboxTileGrid
                projects={filteredProjects}
                activeIndex={safeIndex}
                onSelectProject={handleSelectTile}
                onOpenLive={handleOpenLive}
              />
            </div>

            {/* Row 3: Quick System Feature Cards (Browse/Pass/Spotify equivalent) */}
            <div className="w-full pt-1">
              <XboxBottomTiles
                onHoverTile={playNavigate}
                onClickTile={playSelect}
              />
            </div>
          </>
        ) : (
          <div className="py-20 text-center">
            <p className="font-convection text-[14px] text-neutral-400">
              No hay proyectos disponibles en esta categoría.
            </p>
          </div>
        )}
      </div>

      {/* ─── Bottom Console HUD & Controller Shortcuts ─── */}
      <footer className="relative z-20 w-full max-w-[900px] mx-auto pt-3 pb-1 flex items-center justify-between text-neutral-400 font-convection text-[11px] sm:text-[12px] shrink-0 border-t border-white/10 mt-3">
        {/* Desktop Keyboard Hints */}
        <div className="hidden sm:flex items-center justify-center gap-4 w-full">
          <span className="flex items-center gap-1.5">
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white font-bold border border-white/15">
              ← →
            </kbd>
            <span>Seleccionar Juego</span>
          </span>
          <span className="opacity-30">·</span>
          <span className="flex items-center gap-1.5">
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#107c10] text-white font-bold shadow-[0_0_8px_rgba(16,124,16,0.6)]">
              Espacio / Ⓧ
            </kbd>
            <span>Iniciar Demo</span>
          </span>
          <span className="opacity-30">·</span>
          <span className="flex items-center gap-1.5">
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white font-bold border border-white/15">
              Enter / Ⓨ
            </kbd>
            <span>Ficha Técnica</span>
          </span>
          <span className="opacity-30">·</span>
          <span className="flex items-center gap-1.5">
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white font-bold border border-white/15">
              Q / E
            </kbd>
            <span>Canales</span>
          </span>
        </div>

        {/* Mobile Touch Navigation Guide */}
        <div className="flex sm:hidden items-center justify-between w-full px-2">
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Proyecto anterior"
            className="w-8 h-8 rounded-full bg-white/10 active:scale-95 flex items-center justify-center font-bold text-white text-[12px] border border-white/10"
          >
            ◀
          </button>
          <span className="font-convection text-[11px] text-neutral-400">
            Toca o desliza para explorar
          </span>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Proyecto siguiente"
            className="w-8 h-8 rounded-full bg-white/10 active:scale-95 flex items-center justify-center font-bold text-white text-[12px] border border-white/10"
          >
            ▶
          </button>
        </div>
      </footer>

      {/* ─── Detail Modal ─── */}
      <ProjectDetail project={detailProject} onClose={handleCloseDetail} />
    </section>
  );
}
