"use client";

import { SITE_CONFIG } from "@/config/site";
import { Cpu, Mail, ArrowUpRight } from "lucide-react";

interface XboxBottomTilesProps {
  onHoverTile?: () => void;
  onClickTile?: () => void;
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function XboxBottomTiles({
  onHoverTile,
  onClickTile,
}: XboxBottomTilesProps) {
  const tiles = [
    {
      id: "stack",
      title: "Stack Tecnológico",
      tag: "CORE ARCHITECTURE",
      description: "Frontend, diseño interactivo y rendimiento.",
      href: "#stack",
      isExternal: false,
      renderIcon: () => <Cpu className="w-4 h-4" />,
      gradient: "from-blue-600/30 via-indigo-900/40 to-neutral-900",
      accent: "#38bdf8",
    },
    {
      id: "github",
      title: "GitHub Dev",
      tag: "OPEN SOURCE",
      description: "Repositorios, código fuente y colaboraciones.",
      href: SITE_CONFIG.socials.github,
      isExternal: true,
      renderIcon: () => <GithubIcon className="w-4 h-4" />,
      gradient: "from-purple-600/30 via-neutral-900/40 to-neutral-900",
      accent: "#c084fc",
    },
    {
      id: "linkedin",
      title: "LinkedIn Red",
      tag: "NETWORKING",
      description: "Trayectoria profesional y conexiones.",
      href: SITE_CONFIG.socials.linkedin,
      isExternal: true,
      renderIcon: () => <LinkedinIcon className="w-4 h-4" />,
      gradient: "from-cyan-600/30 via-blue-950/40 to-neutral-900",
      accent: "#0ea5e9",
    },
    {
      id: "contact",
      title: "Hablemos",
      tag: "DISPONIBLE",
      description: "Iniciemos una conversación sobre tu idea.",
      href: "#contact",
      isExternal: false,
      renderIcon: () => <Mail className="w-4 h-4" />,
      gradient: "from-emerald-600/30 via-teal-950/40 to-neutral-900",
      accent: "#10b981",
    },
  ];

  return (
    <div className="w-full">
      {/* Small Header */}
      <div className="flex items-center gap-2 mb-2 px-1">
        <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
        <span className="font-convection text-[11px] font-bold tracking-[0.16em] uppercase text-neutral-400">
          ACCESOS RÁPIDOS DEL SISTEMA
        </span>
      </div>

      {/* 4 Feature Tiles Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        {tiles.map((tile) => (
          <a
            key={tile.id}
            href={tile.href}
            target={tile.isExternal ? "_blank" : undefined}
            rel={tile.isExternal ? "noopener noreferrer" : undefined}
            onMouseEnter={onHoverTile}
            onClick={onClickTile}
            className={`group relative h-[88px] sm:h-[105px] rounded-xl sm:rounded-2xl p-3 sm:p-4 bg-gradient-to-br ${tile.gradient} border border-white/10 hover:border-white/30 transition-all duration-200 shadow-md hover:shadow-xl hover:scale-[1.02] flex flex-col justify-between overflow-hidden cursor-pointer`}
          >
            {/* Subtle Ambient Glow */}
            <div
              className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
              style={{ backgroundColor: tile.accent }}
            />

            {/* Top Row: Tag + Icon */}
            <div className="flex items-center justify-between">
              <span className="font-convection text-[9px] font-bold tracking-wider uppercase text-neutral-300 px-1.5 py-0.5 rounded bg-black/40 border border-white/10">
                {tile.tag}
              </span>
              <div className="flex items-center gap-1 text-neutral-300 group-hover:text-white transition-colors">
                {tile.renderIcon()}
                {tile.isExternal && <ArrowUpRight className="w-3 h-3 opacity-60" />}
              </div>
            </div>

            {/* Bottom Row: Title & Subtitle */}
            <div className="flex flex-col">
              <span className="font-convection text-[13px] sm:text-[14px] font-bold tracking-tight text-white group-hover:text-emerald-300 transition-colors truncate">
                {tile.title}
              </span>
              <span className="font-inter text-[10.5px] sm:text-[11px] text-neutral-300 truncate opacity-80 group-hover:opacity-100">
                {tile.description}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
