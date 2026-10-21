"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { TabCategory } from "@/config/projects";
import { SITE_CONFIG } from "@/config/site";
import { Gamepad2, Wifi, Volume2, VolumeX } from "lucide-react";

interface XboxHeaderProps {
  categories: TabCategory[];
  activeCategory: TabCategory;
  onSelectCategory: (cat: TabCategory) => void;
  counts: Record<TabCategory, number>;
  isSoundEnabled: boolean;
  onToggleSound: () => void;
}

export default function XboxHeader({
  categories,
  activeCategory,
  onSelectCategory,
  counts,
  isSoundEnabled,
  onToggleSound,
}: XboxHeaderProps) {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("es-CO", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative z-30 w-full max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 px-2 sm:px-4 py-2 select-none">
      {/* ─── Left: Gamer Profile & Gamertag ─── */}
      <div className="flex items-center gap-3 sm:gap-3.5 shrink-0 w-full md:w-auto justify-between md:justify-start">
        <div className="relative flex items-center gap-2.5">
          {/* Gamerpic with Xbox Online Ring */}
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full p-[2px] bg-gradient-to-tr from-[#107c10] via-emerald-400 to-[#39ff88] shadow-[0_0_12px_rgba(16,124,16,0.6)]">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-neutral-900">
              <Image
                src={SITE_CONFIG.ogImage || "/avatars/avatar-6.png"}
                alt={SITE_CONFIG.name}
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>
            {/* Online Status Dot */}
            <span
              className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#12141a] shadow-[0_0_8px_#10b981]"
              title="En línea"
            />
          </div>

          {/* Gamertag & Gamerscore */}
          <div className="flex flex-col leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="font-convection font-bold text-[13.5px] sm:text-[15px] tracking-wide text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                {SITE_CONFIG.name}
              </span>
              <span className="px-1.5 py-0.2 text-[9px] font-convection font-black tracking-wider uppercase rounded bg-[#107c10] text-white shadow-[0_0_8px_rgba(16,124,16,0.5)]">
                PRO
              </span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-neutral-300 font-convection">
              <span className="text-[#39ff88] font-bold">10,480 G</span>
              <span className="opacity-40">·</span>
              <span className="text-neutral-400 hidden xs:inline">En línea</span>
            </div>
          </div>
        </div>

        {/* Mobile Clock & SFX */}
        <div className="flex md:hidden items-center gap-2">
          {timeStr && (
            <span className="font-convection text-[12px] font-bold tracking-wider text-neutral-200">
              {timeStr}
            </span>
          )}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={isSoundEnabled ? "Silenciar audio" : "Activar audio"}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-neutral-200 transition-colors"
          >
            {isSoundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#39ff88]" />
            ) : (
              <VolumeX className="w-4 h-4 text-neutral-400" />
            )}
          </button>
        </div>
      </div>

      {/* ─── Center: Xbox Guide Navigation Ribbon (Categories) ─── */}
      <nav
        aria-label="Canales de la biblioteca Xbox"
        className="flex items-center justify-center overflow-x-auto scrollbar-none max-w-full px-1 py-1"
      >
        <div className="flex items-center gap-4 sm:gap-6 md:gap-7 min-w-max" role="tablist">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            const count = counts[cat] ?? 0;
            const isDisabled = count === 0;

            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                aria-disabled={isDisabled}
                disabled={isDisabled}
                onClick={() => onSelectCategory(cat)}
                className={`group relative flex flex-col items-center py-1 transition-all duration-200 outline-none cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                  isActive ? "opacity-100" : "opacity-55 hover:opacity-90"
                }`}
              >
                <span
                  className={`font-convection tracking-[0.14em] uppercase text-[12px] sm:text-[13px] transition-all duration-200 ${
                    isActive
                      ? "font-bold text-white scale-105 drop-shadow-[0_2px_8px_rgba(16,124,16,0.5)]"
                      : "font-medium text-neutral-300"
                  }`}
                >
                  {cat}
                </span>

                {/* Xbox Green Accent Glow Line */}
                <span
                  className={`h-[2.5px] rounded-full transition-all duration-300 mt-1 ${
                    isActive
                      ? "w-7 sm:w-9 bg-[#107c10] shadow-[0_0_12px_#39ff88]"
                      : "w-0 bg-transparent"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>

      {/* ─── Right: System Status & Clock (Desktop) ─── */}
      <div className="hidden md:flex items-center justify-end gap-4 shrink-0">
        {/* Console Status Icons */}
        <div className="flex items-center gap-2.5 text-neutral-300">
          <span title="Control Xbox conectado">
            <Gamepad2 className="w-4 h-4 text-[#39ff88]" />
          </span>
          <span title="Xbox Live conectado">
            <Wifi className="w-4 h-4 text-neutral-300" />
          </span>
          <div className="flex items-center gap-1 pl-1 border-l border-white/15">
            <span className="w-2.5 h-1.5 rounded-sm bg-[#107c10] shadow-[0_0_6px_#39ff88]" />
            <span className="text-[10px] font-mono text-neutral-400">100%</span>
          </div>
        </div>

        {/* Live Clock */}
        {timeStr && (
          <div className="font-convection text-[13px] font-bold tracking-wider text-white px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 shadow-sm">
            {timeStr}
          </div>
        )}

        {/* SFX Button */}
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={isSoundEnabled ? "Silenciar audio" : "Activar audio"}
          title={isSoundEnabled ? "Efectos activados" : "Audio silenciado"}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-neutral-200 border border-white/10 transition-all cursor-pointer text-[11px] font-convection font-medium"
        >
          {isSoundEnabled ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-[#39ff88]" />
              <span className="text-[#39ff88]">SFX</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-neutral-400" />
              <span className="text-neutral-400">MUTE</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
