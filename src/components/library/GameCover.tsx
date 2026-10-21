"use client";

import { memo } from "react";
import { Project } from "@/config/projects";
import { SITE_CONFIG } from "@/config/site";

interface GameCoverProps {
  project: Project;
  isActive: boolean;
  onClick: () => void;
}

export const GameCover = memo(function GameCover({
  project,
  isActive,
  onClick,
}: GameCoverProps) {
  const isMobileDevice = project.device === "mobile";
  const yearText = project.year ? String(project.year) : "TODO";

  return (
    <div
      role="button"
      tabIndex={isActive ? 0 : -1}
      aria-current={isActive ? "true" : undefined}
      aria-label={`Proyecto ${project.title}`}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className="relative group w-[clamp(215px,32vh,280px)] sm:w-[clamp(260px,38.5vh,450px)] h-[clamp(322px,48vh,420px)] sm:h-[clamp(390px,58vh,675px)] shrink-0 cursor-pointer outline-none select-none rounded-[16px] sm:rounded-[20px]"
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {/* 3D Case Body */}
      <div
        className={`relative w-full h-full rounded-[16px] sm:rounded-[20px] overflow-hidden flex flex-col bg-[#14161b] border border-black/35 transition-all duration-300 ${
          isActive
            ? "shadow-[0_30px_70px_rgba(0,0,0,0.65)]"
            : "opacity-90 hover:opacity-100 shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
        }`}
      >
        {/* Physical Plastic Spine Sheen on Left Edge */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-[6px] sm:w-[8px] bg-gradient-to-r from-white/25 via-white/5 to-transparent z-30" />
        {/* Subtle Diagonal Gloss Sheen */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/18 via-transparent to-black/25 z-20" />

        {/* ─── Top Header: Xbox 360 Inspired "JERSON" Case Banner ─── */}
        <div className="relative w-full h-[44px] sm:h-[58px] shrink-0 bg-gradient-to-r from-emerald-700 via-emerald-600 to-green-600 px-3 sm:px-4.5 flex items-center justify-between border-b border-black/40 shadow-sm z-30 overflow-hidden">
          {/* Subtle Top Wave Texture */}
          <div className="pointer-events-none absolute -bottom-3 left-0 right-0 h-6 bg-white/12 rounded-t-full transform scale-x-125" />

          {/* Left: Custom Orb Logo (Personal Guide Sphere) */}
          <div className="relative flex items-center gap-2 sm:gap-2.5">
            <div className="relative w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-white via-[#d1fae5] to-emerald-400 p-[1.5px] shadow-[0_0_10px_rgba(255,255,255,0.75)] flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-gradient-to-b from-emerald-500 to-emerald-800 flex items-center justify-center text-[10px] sm:text-[12px] font-black font-convection text-white tracking-tight">
                J
              </div>
            </div>
            <span className="font-convection text-[11.5px] sm:text-[15px] font-bold text-white tracking-[0.16em] uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
              {SITE_CONFIG.brandName}
            </span>
          </div>

          {/* Right: Badge text */}
          <span className="font-convection text-[9px] sm:text-[11px] uppercase px-1.5 sm:px-2 py-0.5 rounded bg-black/40 text-white/90 border border-white/20 tracking-wider">
            {project.badgeText ?? "EDITION"}
          </span>
        </div>

        {/* ─── Artwork Body ─── */}
        <div className="relative flex-1 w-full bg-gradient-to-b from-[#181a20] to-[#0c0d11] overflow-hidden flex items-center justify-center">
          {/* Background Ambient Pattern/Color */}
          <div
            className="absolute inset-0 opacity-40 mix-blend-screen"
            style={{
              background: `radial-gradient(circle at 50% 40%, ${project.theme.glowColor}, transparent 75%)`,
            }}
          />

          {isMobileDevice ? (
            /* Mobile Device Frame Inside Game Cover */
            <div className="relative w-full h-full flex flex-col items-center justify-center p-3 sm:p-4">
              <div className="relative w-[150px] sm:w-[185px] md:w-[205px] aspect-[9/19] rounded-[22px] bg-black border-[2.5px] border-neutral-700 shadow-[0_14px_30px_rgba(0,0,0,0.85)] overflow-hidden flex items-center justify-center">
                {/* Dynamic Island */}
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-9 sm:w-11 h-2 sm:h-2.5 bg-black rounded-full z-20 pointer-events-none" />

                {isActive ? (
                  <video
                    src={project.cover}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-gradient-to-b from-neutral-800 to-neutral-950">
                    <span className="font-convection text-[10px] text-emerald-400 tracking-wider">
                      MOBILE PREVIEW
                    </span>
                    <span className="font-convection text-[13px] font-medium text-white/90 mt-1">
                      {project.title}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Desktop Web Video/Artwork Showcase */
            <div className="relative w-full h-full">
              {isActive ? (
                <video
                  src={project.cover}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-b from-neutral-800 to-neutral-950 relative">
                  {/* Subtle Poster Graphic */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(#ffffff 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                    }}
                  />
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/80">
                      ▶
                    </div>
                    <span className="text-[14px] font-semibold text-white/95 tracking-tight">
                      {project.title}
                    </span>
                    <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest">
                      {project.category}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ─── Bottom Meta Bar Overlay on Cover Art ─── */}
          <div className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-4 pt-8 bg-gradient-to-t from-black via-black/85 to-transparent z-20 flex items-end justify-between">
            <div className="flex flex-col min-w-0 pr-2">
              <span className="font-convection text-[15px] sm:text-[18px] font-bold text-white tracking-tight truncate drop-shadow">
                {project.title}
              </span>
              <span className="font-convection text-[11px] sm:text-[12.5px] text-emerald-400 tracking-wide truncate">
                {project.subCategory ?? project.category}
              </span>
            </div>

            {/* Rating Box (ESRB Game Rating Style) */}
            <div className="shrink-0 flex flex-col items-center justify-center px-2 py-1 rounded border border-white/60 bg-black/75 text-white font-convection text-[10px] sm:text-[11px] font-bold leading-none shadow">
              <span>{project.device === "mobile" ? "APP" : "WEB"}</span>
              <span className="text-[8px] sm:text-[9px] text-neutral-300 font-normal mt-0.5">
                {yearText}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Compatible Reflection Layer Below ─── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-full left-0 w-full h-[40%] overflow-hidden rounded-[14px] select-none opacity-22"
        style={{
          transform: "scaleY(-1) translateY(4px)",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 85%)",
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 85%)",
        }}
      >
        <div className="w-full h-full bg-gradient-to-b from-[#181a20] to-[#0c0d11] rounded-[14px] border border-white/10 flex flex-col">
          <div className="w-full h-[20px] bg-emerald-600/80" />
          <div
            className="flex-1 w-full"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${project.theme.glowColor}, transparent 80%)`,
            }}
          />
        </div>
      </div>

      {/* ─── Soft Elliptical Floor Shadow ─── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 w-[85%] h-5 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.1)_45%,transparent_75%)] z-0"
      />
    </div>
  );
});
