"use client";

import { useEffect, useCallback } from "react";
import { Project } from "@/config/projects";

interface ProjectDetailProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetail({
  project,
  onClose,
}: ProjectDetailProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "b" || e.key === "B") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!project) return;
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, handleKeyDown]);

  if (!project) return null;

  const isExternal =
    project.projectUrl &&
    project.projectUrl !== "#" &&
    (project.projectUrl.startsWith("http://") ||
      project.projectUrl.startsWith("https://"));

  const isMobile = project.device === "mobile";
  const yearText = project.year ? String(project.year) : "2024";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/80 backdrop-blur-md animate-in fade-in duration-300 select-none"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1180px] max-h-[92vh] rounded-[26px] sm:rounded-[32px] bg-[#12141a] border border-white/12 shadow-[0_35px_90px_rgba(0,0,0,0.85)] overflow-y-auto scrollbar-none flex flex-col md:flex-row overflow-hidden animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Column: Native Screen Format Showcase (Uncropped) */}
        <div className="relative w-full md:w-[520px] lg:w-[600px] shrink-0 bg-[#08090d] flex flex-col items-center justify-center p-5 sm:p-7 lg:p-9 border-b md:border-b-0 md:border-r border-white/10">
          {isMobile ? (
            /* Smartphone Screen Frame (Format 9:19, uncropped) */
            <div className="relative h-[380px] sm:h-[460px] lg:h-[490px] aspect-[9/19] rounded-[28px] sm:rounded-[34px] overflow-hidden border-[3px] border-[#2c2d35] shadow-[0_25px_60px_rgba(0,0,0,0.8)] bg-black flex flex-col">
              {/* Dynamic Island Notch */}
              <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-16 sm:w-20 h-3 bg-black rounded-full z-20 flex items-center justify-end pr-2">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-800" />
              </div>

              {/* Bottom Home Indicator */}
              <div className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 w-16 sm:w-20 h-1 bg-white/40 rounded-full z-20" />

              {/* Mobile Screen Video */}
              <video
                src={project.cover}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            /* Desktop Screen Frame (Aspect 16:10, native screen format, uncropped) */
            <div className="relative w-full aspect-[16/10] rounded-[18px] sm:rounded-[22px] overflow-hidden border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.8)] bg-[#0d0e12] flex flex-col">
              {/* Sleek Browser Window Header */}
              <div className="w-full h-8 sm:h-9 bg-[#15171f] border-b border-white/10 px-3.5 flex items-center justify-between shrink-0 select-none">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="font-mono text-[10.5px] text-white/45 tracking-wide truncate max-w-[220px]">
                  {project.projectUrl !== "#"
                    ? project.projectUrl.replace(/^https?:\/\//, "")
                    : `${project.title.toLowerCase().replace(/\s+/g, "-")}.dev`}
                </div>
                <span className="font-convection text-[9px] uppercase px-1.5 py-0.5 rounded bg-white/6 text-white/70 border border-white/10 font-bold">
                  DESKTOP
                </span>
              </div>

              {/* Full Uncropped Video */}
              <div className="relative flex-1 w-full bg-black overflow-hidden">
                <video
                  src={project.cover}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Game Data & Description */}
        <div className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-left overflow-y-auto scrollbar-none">
          <div>
            {/* Top Header metadata */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-convection text-[11.5px] sm:text-[13px] uppercase tracking-wider text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                {project.category} · {project.subCategory ?? "PROYECTO"}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ficha"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/6 hover:bg-white/12 text-white/70 hover:text-white flex items-center justify-center text-[16px] sm:text-[18px] transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Title (Enlarged and bold) */}
            <h2
              id="project-detail-title"
              className="font-convection text-[30px] sm:text-[40px] lg:text-[46px] font-bold text-white tracking-[-0.015em] leading-[1.1] mt-1"
            >
              {project.title}
            </h2>

            {/* Year & Publisher */}
            <div className="mt-2 flex items-center gap-3 font-convection text-[13px] sm:text-[14.5px] text-white/65">
              <span>{yearText}</span>
              <span className="opacity-40">·</span>
              <span>{project.publisher ?? "Jerson Portfolio"}</span>
            </div>

            {/* Full Description (Enlarged) */}
            <p className="mt-5 text-[15px] sm:text-[16.5px] leading-relaxed text-neutral-200/95 font-normal">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="mt-7">
              <h4 className="font-convection text-[12px] sm:text-[13px] uppercase tracking-widest text-white/50 mb-3">
                Tecnologías & Herramientas
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-convection text-[12px] sm:text-[13px] px-3.5 py-1.5 rounded-lg bg-white/6 border border-white/10 text-white/90 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 font-convection">
            {isExternal ? (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 h-12 inline-flex items-center justify-center gap-2.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-[14px] sm:text-[15px] tracking-tight transition-all active:scale-[0.98] shadow-lg shadow-emerald-500/25 cursor-pointer"
              >
                <span className="w-5 h-5 rounded-full bg-black/20 text-black font-black text-[11px] flex items-center justify-center">
                  A
                </span>
                <span>Visitar Proyecto</span>
                <span className="text-[14px]">↗</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="flex-1 h-12 inline-flex items-center justify-center gap-2.5 px-6 rounded-xl bg-white/10 text-white/40 font-bold text-[14px] sm:text-[15px] tracking-tight cursor-not-allowed"
              >
                <span className="w-5 h-5 rounded-full bg-white/20 text-white/40 font-black text-[11px] flex items-center justify-center">
                  A
                </span>
                <span>Próximamente</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="h-12 inline-flex items-center justify-center gap-2.5 px-6 rounded-xl bg-white/6 hover:bg-white/12 text-white/90 hover:text-white text-[14px] font-medium transition-colors cursor-pointer border border-white/10"
            >
              <span className="w-5 h-5 rounded-full bg-rose-500 text-white font-black text-[11px] flex items-center justify-center shadow-xs">
                B
              </span>
              <span>Volver (Esc)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
