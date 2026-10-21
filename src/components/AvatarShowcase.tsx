"use client";

import { useState, useEffect, useCallback, useRef, TouchEvent } from "react";
import Image from "next/image";
import { AVATAR_VERSIONS, AvatarVersion } from "@/config/avatars";
import { INSTITUTION_BADGES, TECH_BADGES, ProfileBadge } from "@/config/badges";
import { SITE_CONFIG } from "@/config/site";
import InstitutionModal from "@/components/InstitutionModal";

interface AvatarShowcaseProps {
  avatars?: AvatarVersion[];
}

export default function AvatarShowcase({
  avatars = AVATAR_VERSIONS,
}: AvatarShowcaseProps) {
  const total = avatars.length;
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [selectedInstitution, setSelectedInstitution] =
    useState<ProfileBadge | null>(null);

  // Track visibility of AvatarShowcase in viewport to prevent global keyboard conflicts
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting && entry.intersectionRatio > 0.25);
      },
      { threshold: [0, 0.25, 0.5] }
    );

    observer.observe(el);
    return () => observer.disconnect();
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
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Automatically rotate to the next avatar every 20 seconds
  useEffect(() => {
    if (total <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 20000);

    return () => clearInterval(interval);
  }, [total, currentIndex]);

  // Keyboard navigation support (ArrowLeft / ArrowRight) - strictly scoped
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only react if Avatar section is visible in the viewport
      if (!isVisible) return;

      // Ignore if user is interacting with form inputs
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

      // Ignore if any modal is currently open
      if (
        selectedInstitution !== null ||
        document.querySelector('[role="dialog"]') ||
        document.querySelector('[aria-modal="true"]')
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        goToNext();
      } else if (e.key === "ArrowLeft") {
        goToPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrev, isVisible, selectedInstitution]);

  // Touch gesture handling for mobile swipe
  const handleTouchStart = (e: TouchEvent<HTMLButtonElement>) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLButtonElement>) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    setTouchStartX(null);
  };

  return (
    <>
      <div ref={containerRef} className="flex flex-col items-center justify-center w-full select-none">
        {/* Floating Avatar PNG (55-65vh desktop, 70vw mobile, zero card/background) */}
        <button
          type="button"
          aria-label={`Cambiar avatar (${currentIndex + 1} de ${total})`}
          onClick={goToNext}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="group relative cursor-pointer bg-transparent border-0 p-0 outline-none 
                     focus-visible:ring-1 focus-visible:ring-[var(--accent)] rounded-xl
                     w-[70vw] max-w-[340px] sm:w-[48vh] sm:max-w-[500px]
                     h-[48vh] sm:h-[58vh] lg:h-[62vh]
                     flex items-center justify-center transition-transform duration-200 active:scale-[0.985]"
        >
          {avatars.map((avatar, index) => {
            const isActive = index === currentIndex;
            return (
              <div
                key={avatar.id}
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ease-out ${
                  isActive
                    ? "opacity-100 z-10"
                    : "opacity-0 pointer-events-none z-0"
                }`}
              >
                <Image
                  src={avatar.src}
                  alt={avatar.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 640px) 70vw, 55vh"
                  className="object-contain object-bottom drop-shadow-md"
                />
              </div>
            );
          })}
        </button>

        {/* Identity: Name + Blinking Cursor + Short Role */}
        <div className="mt-3 sm:mt-4 flex flex-col items-center text-center">
          <h1 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.02em] text-[var(--text-primary)] leading-tight">
            {SITE_CONFIG.name}
            <span aria-hidden="true" className="cursor-blink font-mono ml-0.5">
              _
            </span>
          </h1>
          <p className="font-mono text-[12px] sm:text-[13px] text-[var(--text-secondary)] tracking-tight mt-1">
            {SITE_CONFIG.role}
          </p>
        </div>

        {/* Single Small Row of Monochrome Icons (Institutions + Tech) with Color Hover & Tooltips */}
        <div
          aria-label="Insignias académicas y tecnológicas"
          className="mt-4 sm:mt-5 flex items-center justify-center gap-3 sm:gap-4"
        >
          {INSTITUTION_BADGES.map((badge) => (
            <button
              key={badge.id}
              type="button"
              onClick={() => setSelectedInstitution(badge)}
              title={`${badge.name} — Ver detalles`}
              aria-label={`${badge.name} — Ver detalles`}
              className="group/badge relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg 
                         grayscale opacity-60 hover:grayscale-0 hover:opacity-100 
                         focus-visible:grayscale-0 focus-visible:opacity-100
                         focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]
                         transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
            >
              <Image
                src={badge.icon}
                alt={badge.name}
                width={28}
                height={28}
                unoptimized
                style={{ width: "auto", height: "auto" }}
                className="object-contain max-w-[22px] max-h-[24px] sm:max-w-[26px] sm:max-h-[28px]"
              />
              <span className="font-mono pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/badge:opacity-100 group-focus-visible/badge:opacity-100 transition-opacity duration-150 px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-primary)] text-[10px] tracking-tight whitespace-nowrap shadow-md z-30">
                {badge.name}
              </span>
            </button>
          ))}

          <span
            aria-hidden="true"
            className="w-[3px] h-[3px] rounded-full bg-[var(--text-secondary)]/40"
          />

          {TECH_BADGES.map((badge) => (
            <a
              key={badge.id}
              href={badge.href}
              target="_blank"
              rel="noopener noreferrer"
              title={badge.name}
              aria-label={badge.name}
              className="group/badge relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg 
                         grayscale opacity-60 hover:grayscale-0 hover:opacity-100 
                         focus-visible:grayscale-0 focus-visible:opacity-100
                         focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]
                         transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
            >
              <Image
                src={badge.icon}
                alt={badge.name}
                width={22}
                height={22}
                unoptimized
                style={{ width: "auto", height: "auto" }}
                className="object-contain max-w-[18px] max-h-[18px] sm:max-w-[20px] sm:max-h-[20px]"
              />
              <span className="font-mono pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover/badge:opacity-100 group-focus-visible/badge:opacity-100 transition-opacity duration-150 px-2 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-primary)] text-[10px] tracking-tight whitespace-nowrap shadow-md z-30">
                {badge.name}
              </span>
            </a>
          ))}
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
