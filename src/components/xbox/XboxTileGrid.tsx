"use client";

import { useRef, TouchEvent } from "react";
import { Project } from "@/config/projects";

interface XboxTileGridProps {
  projects: Project[];
  activeIndex: number;
  onSelectProject: (index: number) => void;
  onOpenLive: (project: Project) => void;
}

export default function XboxTileGrid({
  projects,
  activeIndex,
  onSelectProject,
  onOpenLive,
}: XboxTileGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#107c10] shadow-[0_0_8px_#39ff88]" />
          <h4 className="font-convection text-[12px] sm:text-[13px] font-bold tracking-[0.16em] uppercase text-neutral-300">
            JUEGOS & PROYECTOS RECIENTES
          </h4>
        </div>
        <span className="font-convection text-[11px] text-neutral-400">
          {projects.length} {projects.length === 1 ? "título" : "títulos"}
        </span>
      </div>

      {/* Grid / Horizontal Row of Tiles */}
      <div
        ref={containerRef}
        role="listbox"
        aria-label="Lista de proyectos estilo Xbox"
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4 overflow-x-auto scrollbar-none pb-2"
      >
        {projects.map((proj, idx) => {
          const isSelected = activeIndex === idx;
          const isVideo = proj.cover?.endsWith(".mp4");

          return (
            <button
              key={proj.id}
              role="option"
              aria-selected={isSelected}
              onClick={() => onSelectProject(idx)}
              onDoubleClick={() => onOpenLive(proj)}
              className={`group relative aspect-[16/10] sm:aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-900 border-2 text-left transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#39ff88] ${
                isSelected
                  ? "border-[#107c10] scale-[1.03] shadow-[0_0_24px_rgba(16,124,16,0.65)] ring-2 ring-emerald-400/40 z-10"
                  : "border-white/10 hover:border-white/40 hover:scale-[1.02] shadow-[0_8px_20px_rgba(0,0,0,0.5)] opacity-80 hover:opacity-100"
              }`}
            >
              {/* Tile Media */}
              {isVideo ? (
                <video
                  src={proj.cover}
                  muted
                  loop
                  playsInline
                  autoPlay={isSelected}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${proj.cover})` }}
                />
              )}

              {/* Selection Halo / Glow Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-200 ${
                  isSelected ? "opacity-90" : "opacity-70 group-hover:opacity-50"
                }`}
              />

              {/* Corner Badge */}
              {proj.badgeText && (
                <div className="absolute top-2 right-2">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-convection font-bold tracking-wider uppercase ${
                      isSelected
                        ? "bg-[#107c10] text-white shadow-[0_0_8px_rgba(16,124,16,0.7)]"
                        : "bg-black/60 text-neutral-300 backdrop-blur-sm"
                    }`}
                  >
                    {proj.badgeText}
                  </span>
                </div>
              )}

              {/* Bottom Project Title & Category */}
              <div className="absolute bottom-0 inset-x-0 p-2 sm:p-2.5 flex flex-col">
                <span
                  className={`font-convection text-[12px] sm:text-[13px] font-bold tracking-tight truncate leading-tight ${
                    isSelected ? "text-white" : "text-neutral-200 group-hover:text-white"
                  }`}
                >
                  {proj.title}
                </span>
                <span className="font-convection text-[10px] text-neutral-400 tracking-wide truncate">
                  {proj.category}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
