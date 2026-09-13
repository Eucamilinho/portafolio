"use client";

import { useState, useEffect, useCallback, TouchEvent } from "react";
import Image from "next/image";
import { AVATAR_VERSIONS, AvatarVersion } from "@/config/avatars";
import { INSTITUTION_BADGES, TECH_BADGES, ProfileBadge } from "@/config/badges";
import InstitutionModal from "@/components/InstitutionModal";

interface AvatarShowcaseProps {
  avatars?: AvatarVersion[];
}

export default function AvatarShowcase({
  avatars = AVATAR_VERSIONS,
}: AvatarShowcaseProps) {
  const total = avatars.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [selectedInstitution, setSelectedInstitution] = useState<ProfileBadge | null>(null);
  const [isDeployed, setIsDeployed] = useState(false);
  const [deployFinished, setDeployFinished] = useState(false);

  // Trigger unfolding deployment animation on initial startup
  useEffect(() => {
    const startTimer = setTimeout(() => {
      setIsDeployed(true);
    }, 550);

    const finishTimer = setTimeout(() => {
      setDeployFinished(true);
    }, 1750);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(finishTimer);
    };
  }, []);

  // Pick a random avatar on mount cleanly after hydration
  useEffect(() => {
    if (total <= 1) return;
    const rafId = requestAnimationFrame(() => {
      setCurrentIndex(Math.floor(Math.random() * total));
    });
    return () => cancelAnimationFrame(rafId);
  }, [total]);


  const goToNext = useCallback(() => {
    if (total <= 1) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    if (total <= 1) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Automatically rotate to the next avatar every 20 seconds
  useEffect(() => {
    if (total <= 1) return;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 20000); // 20 seconds

    return () => clearInterval(interval);
  }, [total, currentIndex]);



  // Keyboard navigation support (ArrowLeft / ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        goToNext();
      } else if (e.key === "ArrowLeft") {
        goToPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrev]);

  // Touch gesture handling for mobile swipe
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    // Minimum swipe threshold (40px)
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    setTouchStartX(null);
  };

  // Reset transition state after animation
  useEffect(() => {
    if (!isTransitioning) return;
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [isTransitioning, currentIndex]);


  return (
    <>
      <div className="flex items-center justify-center gap-2.5 sm:gap-4 p-0 select-none">
      {/* Columna Izquierda: Instituciones (SENA, UDES) - 2 botones en modo Glass */}
      <div className="flex flex-col w-[52px] sm:w-[72px] h-[170px] sm:h-[220px] gap-2.5 sm:gap-3">
        {INSTITUTION_BADGES.map((badge, index) => {
          const deployStyle = !deployFinished
            ? {
                opacity: isDeployed ? 1 : 0,
                transform: isDeployed
                  ? "translateX(0) scale(1)"
                  : "translateX(28px) scale(0.82)",
                transition:
                  "opacity 650ms cubic-bezier(0.16, 1, 0.3, 1), transform 650ms cubic-bezier(0.34, 1.45, 0.64, 1)",
                transitionDelay: `${160 + index * 120}ms`,
              }
            : undefined;

          return (
            <button
              key={badge.id}
              type="button"
              onClick={() => setSelectedInstitution(badge)}
              title={`${badge.name} — Ver detalles`}
              aria-label={`${badge.name} — Ver detalles`}
              style={deployStyle}
              className="group/badge relative flex-1 w-full flex items-center justify-center 
                         rounded-[14px] sm:rounded-[18px] bg-[var(--bg-glass)] backdrop-blur-md saturate-150 
                         shadow-[0_4px_20px_rgba(0,0,0,0.06)] 
                         transition-all duration-200 
                         hover:scale-105 active:scale-95 cursor-pointer p-1 sm:p-1.5"
            >
            <div className="relative w-[46px] h-[60px] sm:w-[64px] sm:h-[84px] flex items-center justify-center">
              <Image
                src={badge.icon}
                alt={badge.name}
                width={80}
                height={96}
                unoptimized
                style={{ width: "auto", height: "auto" }}
                className="object-contain max-w-full max-h-full drop-shadow-sm"
              />
            </div>

            {/* Tooltip flotante */}
            <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/badge:opacity-100 transition-opacity duration-150 px-2.5 py-0.5 rounded-md bg-[#262626] text-[#fafafa] text-[11px] font-normal tracking-tight whitespace-nowrap shadow-lg z-30">
              {badge.name}
            </span>
          </button>
          );
        })}
      </div>

      {/* 
        Kirschberg Elevated Surface Card:
        - Canvas: #181818 (surrounding)
        - Surface: White (#ffffff)
        - Border radius: 24px (rounded-[24px])
        - Aspect ratio 1:1 square
        - Edge-to-edge content with 24px radius masking
        - Strictly ZERO text
      */}
      <div
        role="region"
        aria-label="Avatar Showcase"
        tabIndex={0}
        onClick={goToNext}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="group relative cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#a3a3a3] 
                   w-[170px] sm:w-[220px] aspect-square 
                   rounded-[20px] sm:rounded-[24px] bg-[var(--bg-glass)] backdrop-blur-md saturate-150 shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden 
                   transition-transform duration-200 active:scale-[0.985]"
      >
        {/* Render all avatars stacked for instant caching and zero layout shift */}
        {avatars.map((avatar, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={avatar.id}
              className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 pointer-events-none z-0"
              }`}
            >
              <Image
                src={avatar.src}
                alt=""
                aria-hidden="true"
                fill
                priority={index === 0}
                sizes="(max-width: 640px) 170px, 220px"
                className="object-contain rounded-[20px] sm:rounded-[24px]"
              />
            </div>
          );
        })}
      </div>

      {/* Columna Derecha: Tecnologías y Lenguajes (React, JavaScript, Python) - 3 botones en modo Glass */}
      <div className="flex flex-col w-[52px] sm:w-[72px] h-[170px] sm:h-[220px] gap-2 sm:gap-2.5">
        {TECH_BADGES.map((badge, index) => {
          const deployStyle = !deployFinished
            ? {
                opacity: isDeployed ? 1 : 0,
                transform: isDeployed
                  ? "translateX(0) scale(1)"
                  : "translateX(-28px) scale(0.82)",
                transition:
                  "opacity 650ms cubic-bezier(0.16, 1, 0.3, 1), transform 650ms cubic-bezier(0.34, 1.45, 0.64, 1)",
                transitionDelay: `${160 + index * 100}ms`,
              }
            : undefined;

          return (
            <a
              key={badge.id}
              href={badge.href}
              target="_blank"
              rel="noopener noreferrer"
              title={badge.name}
              aria-label={badge.name}
              style={deployStyle}
              className="group/badge relative flex-1 w-full flex items-center justify-center 
                         rounded-[14px] sm:rounded-[18px] bg-[var(--bg-glass)] backdrop-blur-md saturate-150 
                         shadow-[0_4px_20px_rgba(0,0,0,0.06)] 
                         transition-all duration-200 
                         hover:scale-105 active:scale-95 cursor-pointer p-1 sm:p-1.5"
            >
              <div className="relative w-[36px] h-[36px] sm:w-[48px] sm:h-[48px] flex items-center justify-center">
                <Image
                  src={badge.icon}
                  alt={badge.name}
                  width={52}
                  height={52}
                  unoptimized
                  style={{ width: "auto", height: "auto" }}
                  className="object-contain max-w-full max-h-full"
                />
              </div>

              {/* Tooltip flotante */}
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/badge:opacity-100 transition-opacity duration-150 px-2.5 py-0.5 rounded-md bg-[#262626] text-[#fafafa] text-[11px] font-normal tracking-tight whitespace-nowrap shadow-lg z-30">
                {badge.name}
              </span>
            </a>
          );
        })}
      </div>
    </div>

    {/* Modal Interactivo de Información Institucional */}
    <InstitutionModal
      badge={selectedInstitution}
      onClose={() => setSelectedInstitution(null)}
    />
  </>
);
}
