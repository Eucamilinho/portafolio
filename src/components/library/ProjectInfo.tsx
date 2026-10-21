"use client";

import { Project } from "@/config/projects";

interface ProjectInfoProps {
  project: Project;
  onOpen: () => void;
  onDetails?: () => void;
}

export default function ProjectInfo({
  project,
  onOpen,
  onDetails,
}: ProjectInfoProps) {
  const yearText = project.year ? String(project.year) : "2024";

  return (
    <div className="relative w-full max-w-[560px] mx-auto px-4 flex flex-col items-center text-center select-none">
      {/* Project Title (Convection typography, mobile-first) */}
      <h3 className="font-convection text-[22px] sm:text-[32px] md:text-[38px] font-bold text-[var(--nxe-text-title)] tracking-tight leading-tight transition-all duration-200">
        {project.title}
      </h3>

      {/* Single Minimalist Subtitle */}
      <p className="mt-1 font-convection text-[12px] sm:text-[14px] font-medium text-[var(--nxe-text-body)] tracking-wide">
        <span>{project.category}</span>
        {project.subCategory && <span> · {project.subCategory}</span>}
        <span className="mx-1.5 opacity-30">·</span>
        <span className="text-emerald-500 font-semibold">{yearText}</span>
      </p>

      {/* Minimalist Controller HUD Buttons [A] & [B] */}
      <div className="mt-2.5 sm:mt-3 flex items-center justify-center gap-3 sm:gap-4 text-[12px] sm:text-[13px] font-convection">
        {/* [ A ] Button */}
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Abrir proyecto ${project.title}`}
          className="group inline-flex items-center gap-1.5 text-[var(--nxe-text-title)] hover:opacity-80 transition-opacity cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-neutral-400 rounded-full px-2 sm:px-2.5 py-0.5"
        >
          <span className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-emerald-500 group-hover:bg-emerald-400 text-white font-convection font-bold text-[10px] sm:text-[11px] flex items-center justify-center shadow-xs transition-transform group-hover:scale-110">
            A
          </span>
          <span className="font-medium tracking-tight">Abrir</span>
        </button>

        <span className="opacity-25">·</span>

        {/* [ B ] Button */}
        <button
          type="button"
          onClick={onDetails ?? onOpen}
          aria-label={`Ver ficha de ${project.title}`}
          className="group inline-flex items-center gap-1.5 text-[var(--nxe-text-body)] hover:text-[var(--nxe-text-title)] transition-colors cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-neutral-400 rounded-full px-2 sm:px-2.5 py-0.5"
        >
          <span className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-rose-500 group-hover:bg-rose-400 text-white font-convection font-bold text-[10px] sm:text-[11px] flex items-center justify-center shadow-xs transition-transform group-hover:scale-110">
            B
          </span>
          <span className="font-medium tracking-tight">Ficha</span>
        </button>
      </div>
    </div>
  );
}
