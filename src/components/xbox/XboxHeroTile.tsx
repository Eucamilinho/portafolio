"use client";

import { Project } from "@/config/projects";
import { Play, FileText, ExternalLink, Sparkles } from "lucide-react";

interface XboxHeroTileProps {
  project: Project;
  onOpenLive: (project: Project) => void;
  onOpenDetail: (project: Project) => void;
}

export default function XboxHeroTile({
  project,
  onOpenLive,
  onOpenDetail,
}: XboxHeroTileProps) {
  const isVideo = project.cover?.endsWith(".mp4");
  const isExternal =
    project.projectUrl &&
    project.projectUrl !== "#" &&
    (project.projectUrl.startsWith("http://") || project.projectUrl.startsWith("https://"));

  return (
    <article
      aria-label={`Proyecto destacado: ${project.title}`}
      className="group relative w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-900/90 border-2 border-white/15 hover:border-[#107c10] transition-all duration-300 shadow-[0_15px_40px_rgba(0,0,0,0.7)] hover:shadow-[0_0_35px_rgba(16,124,16,0.45)] flex flex-col md:flex-row"
    >
      {/* ─── Media Showcase Container (Screen format 16:9, uncropped) ─── */}
      <div className="relative w-full md:w-[60%] lg:w-[62%] aspect-[16/10] sm:aspect-[16/9] bg-black overflow-hidden flex items-center justify-center shrink-0">
        {isVideo ? (
          <video
            key={project.id}
            src={project.cover}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-contain sm:object-cover scale-[1.01] transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
            style={{ backgroundImage: `url(${project.cover})` }}
          />
        )}

        {/* Top Floating Badge on Video */}
        <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 shadow-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            <span className="font-convection text-[10px] font-bold tracking-widest uppercase text-white">
              {project.badgeText || "EN EJECUCIÓN"}
            </span>
          </div>

          {project.device === "mobile" && (
            <span className="px-2 py-0.5 rounded-full bg-blue-500/80 backdrop-blur-md text-[10px] font-convection font-bold uppercase text-white shadow-sm">
              MOBILE APP
            </span>
          )}
        </div>

        {/* Subtle Video Gradient Overlay at bottom for clean edge */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none md:hidden" />
      </div>

      {/* ─── Project Meta & Action Controls ─── */}
      <div className="flex-1 flex flex-col justify-between p-4 sm:p-6 md:p-7 bg-gradient-to-b from-neutral-900/95 via-neutral-900/90 to-black/95 text-white">
        <div>
          {/* Category & Status */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="font-convection text-[11px] font-bold tracking-[0.16em] uppercase text-emerald-400">
              {project.category} {project.subCategory ? `· ${project.subCategory}` : ""}
            </span>
            <span className="text-[11px] font-mono text-neutral-400">
              {project.year || "2024"}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-convection text-[22px] sm:text-[28px] md:text-[32px] font-bold tracking-tight text-white leading-tight mb-2 group-hover:text-emerald-300 transition-colors">
            {project.title}
          </h3>

          {/* Description */}
          <p className="font-inter text-[13px] sm:text-[14px] text-neutral-300 line-clamp-2 sm:line-clamp-3 leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="font-convection text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-white/10 text-neutral-200 border border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons (Xbox Console Style) */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
          {/* Primary Action Button (Play / Demo) */}
          <button
            type="button"
            onClick={() => onOpenLive(project)}
            className="flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-convection font-bold text-[13px] tracking-wide text-white bg-[#107c10] hover:bg-[#159415] active:scale-95 transition-all shadow-[0_0_20px_rgba(16,124,16,0.6)] cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>{isExternal ? "Iniciar Proyecto" : "Ver Demo"}</span>
            <span className="font-mono text-[10px] opacity-75 hidden xs:inline">Ⓧ</span>
          </button>

          {/* Secondary Action Button (Details Modal) */}
          <button
            type="button"
            onClick={() => onOpenDetail(project)}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-convection font-medium text-[13px] text-neutral-200 bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 transition-all cursor-pointer"
          >
            <FileText className="w-4 h-4 text-neutral-300" />
            <span>Ficha Técnica</span>
            <span className="font-mono text-[10px] opacity-60">Ⓨ</span>
          </button>
        </div>
      </div>
    </article>
  );
}
