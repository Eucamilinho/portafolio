"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { ProfileBadge } from "@/config/badges";

interface InstitutionModalProps {
  badge: ProfileBadge | null;
  onClose: () => void;
}

export default function InstitutionModal({
  badge,
  onClose,
}: InstitutionModalProps) {
  // Handle escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!badge) return;

    window.addEventListener("keydown", handleKeyDown);
    // Lock body scroll while modal is open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [badge, handleKeyDown]);

  if (!badge) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Modal Surface Container with max-height and internal scrolling */}
      <div
        className="relative w-full max-w-[660px] max-h-[92dvh] sm:max-h-[88vh] 
                   rounded-[22px] sm:rounded-[28px] 
                   bg-[var(--bg-canvas)] border border-[var(--text-primary)]/10 
                   shadow-[0_24px_60px_rgba(0,0,0,0.5)] 
                   overflow-y-auto overscroll-contain 
                   scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden 
                   animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal Floating Close Button */}
        <button
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-3 right-3 sm:top-5 sm:right-5 w-8 h-8 rounded-full 
                     flex items-center justify-center 
                     bg-[var(--bg-glass)] sm:bg-transparent text-[var(--text-secondary)] 
                     hover:text-[var(--text-primary)] hover:bg-[var(--text-primary)]/10 
                     transition-colors cursor-pointer z-20 shadow-sm sm:shadow-none"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Responsive Content: Stacked on mobile, 2-column grid on sm+ screens */}
        <div className="p-4 sm:p-8 flex flex-col sm:grid sm:grid-cols-[190px_1fr] md:grid-cols-[220px_1fr] gap-4 sm:gap-7 items-center">
          {/* Columna Izquierda: Imagen / Insignia en Pedestal Glass */}
          <div className="flex items-center justify-center w-full h-[130px] sm:h-[240px] 
                          rounded-[16px] sm:rounded-[20px] bg-[var(--bg-glass)] backdrop-blur-md saturate-150 
                          shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] p-3 sm:p-4 shrink-0">
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={badge.icon}
                alt={badge.name}
                width={180}
                height={180}
                unoptimized
                style={{ width: "auto", height: "auto" }}
                className="object-contain max-w-[100px] max-h-[115px] sm:max-w-[190px] sm:max-h-[200px] drop-shadow-md"
              />
            </div>
          </div>

          {/* Columna Derecha: Información Estructurada */}
          <div className="flex flex-col text-left w-full min-w-0">
            {/* Tag / Periodo */}
            {badge.period && (
              <span className="font-mono inline-block self-start text-[10px] sm:text-[11px] uppercase tracking-wider font-medium text-[var(--text-secondary)] bg-[var(--text-primary)]/5 px-2.5 py-0.5 sm:py-1 rounded-md mb-1.5 sm:mb-2">
                {badge.period}
              </span>
            )}

            {/* Sigla y Nombre Oficial */}
            <h2
              id="modal-title"
              className="text-[20px] sm:text-[26px] font-medium leading-tight text-[var(--text-primary)] tracking-[-0.3px]"
            >
              {badge.name}
            </h2>

            {badge.fullName && (
              <p className="text-[12px] sm:text-[13px] text-[var(--text-secondary)] font-normal mt-0.5 tracking-[-0.1px]">
                {badge.fullName}
              </p>
            )}

            {/* Titulación o Programa */}
            {badge.degree && (
              <div className="mt-2.5 sm:mt-3 pt-2.5 sm:pt-3 border-t border-[var(--text-primary)]/10">
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--text-secondary)]/80 font-medium">
                  Programa / Carrera
                </span>
                <p className="text-[13px] sm:text-[15px] font-normal text-[var(--text-primary)] mt-0.5">
                  {badge.degree}
                </p>
              </div>
            )}

            {/* Resumen / Descripción */}
            {badge.summary && (
              <p className="mt-2.5 sm:mt-3 text-[12px] sm:text-[13.5px] leading-relaxed text-[var(--text-secondary)] font-normal">
                {badge.summary}
              </p>
            )}

            {/* Competencias / Habilidades Clave */}
            {badge.skills && badge.skills.length > 0 && (
              <div className="flex flex-wrap gap-1 sm:gap-1.5 mt-2.5 sm:mt-3.5">
                {badge.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-[10px] sm:text-[11px] px-2 py-0.5 rounded-md bg-[var(--bg-glass)] text-[var(--text-secondary)] border border-[var(--text-primary)]/5 font-normal"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}

            {/* Botones de Acción (Adaptados a Móvil con Touch Targets Cómodos) */}
            <div className="mt-4 sm:mt-5 pt-3 border-t border-[var(--text-primary)]/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
              <a
                href={badge.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-[12px] 
                           bg-[var(--text-primary)] text-[var(--bg-canvas)] 
                           text-[13px] font-medium tracking-tight 
                           hover:opacity-90 active:scale-[0.98] transition-all"
              >
                <span>Visitar sitio oficial</span>
                <span className="text-[12px]">↗</span>
              </a>

              <button
                onClick={onClose}
                className="px-3 py-2 rounded-[12px] text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--text-primary)]/5 transition-colors cursor-pointer text-center"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
