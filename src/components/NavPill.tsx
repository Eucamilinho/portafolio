"use client";

import { useState, useEffect } from "react";

interface NavPillProps {
  brandName?: string;
}

export default function NavPill({ brandName = "Jerson" }: NavPillProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Sync theme with document class on mount cleanly
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const isLight = document.documentElement.classList.contains("light");
      setTheme(isLight ? "light" : "dark");
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    if (nextTheme === "light") {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      localStorage.setItem("portfolio-theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
      localStorage.setItem("portfolio-theme", "dark");
    }
  };

  // Close menu on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* 
        Floating Navigation Pill (David Kirschberg Design System)
        - Centered floating bar with 16px border-radius
        - Inter 400 at 16px #fafafa
        - Theme toggle (Día / Noche) + Letter Contact + Hamburger icon
        - Margin ~24px from top viewport edge
      */}
      <nav
        aria-label="Navegación principal"
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 
                   w-[min(92vw,560px)]
                   flex items-center justify-between 
                   px-6 py-2.5 
                   rounded-[16px] bg-[var(--bg-glass)] backdrop-blur-md saturate-150 shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                   select-none cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="text-[16px] leading-none text-[var(--text-primary)] font-normal tracking-[-0.14px]">
          {brandName}
        </span>

        <div className="flex items-center gap-2.5">
          {/* Theme Toggle Button (Día / Noche) */}
          <button
            type="button"
            aria-label={theme === "dark" ? "Cambiar a modo día" : "Cambiar a modo noche"}
            title={theme === "dark" ? "Modo día" : "Modo noche"}
            onClick={(e) => {
              e.stopPropagation();
              toggleTheme();
            }}
            className="flex items-center justify-center w-8 h-8 rounded-[10px] 
                       bg-transparent 
                       hover:bg-[var(--text-primary)]/10 transition-colors"
          >
            {theme === "dark" ? (
              /* Sun Icon (Modo Día) */
              <svg
                className="w-4 h-4 text-[var(--text-primary)] transition-transform duration-200 hover:rotate-45"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="1.75"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              /* Moon Icon (Modo Noche) */
              <svg
                className="w-4 h-4 text-[var(--text-primary)] transition-transform duration-200 hover:-rotate-12"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="1.75"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>

          {/* Contact Letter Button */}
          <a
            href="mailto:contacto@jerson.dev"
            aria-label="Contactar por correo"
            title="Contacto"
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="flex items-center justify-center w-8 h-8 rounded-[10px] 
                       bg-transparent 
                       hover:bg-[var(--text-primary)]/10 transition-colors group"
          >
            <svg
              className="w-4 h-4 text-[var(--text-primary)] group-hover:opacity-80 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="1.75"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </a>

          {/* Hamburger Icon */}
          <button
            type="button"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
            className="flex flex-col justify-center items-center gap-[4px] w-5 h-5 focus:outline-none ml-1"
          >
            <span
              className={`block w-4 h-[1.5px] bg-[var(--text-primary)] transition-transform duration-200 ${
                isOpen ? "rotate-45 translate-y-[5.5px]" : ""
              }`}
            />
            <span
              className={`block w-4 h-[1.5px] bg-[var(--text-primary)] transition-opacity duration-200 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block w-4 h-[1.5px] bg-[var(--text-primary)] transition-transform duration-200 ${
                isOpen ? "-rotate-45 -translate-y-[5.5px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Minimalist Floating Overlay Menu */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[var(--bg-canvas)]/80 backdrop-blur-sm flex items-start justify-center pt-24"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-[min(90vw,360px)] rounded-[24px] bg-[var(--bg-surface)] shadow-2xl p-6 flex flex-col gap-4 select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-3">
              <a
                href="#projects"
                onClick={() => setIsOpen(false)}
                className="text-[16px] text-[var(--text-primary)] font-normal hover:opacity-80 transition-opacity flex items-center justify-between py-1"
              >
                <span>Proyectos</span>
                <span className="text-[14px] text-[var(--text-secondary)]">↗</span>
              </a>
              <a
                href="mailto:contacto@jerson.dev"
                onClick={() => setIsOpen(false)}
                className="text-[16px] text-[var(--text-primary)] font-normal hover:opacity-80 transition-opacity flex items-center justify-between py-1"
              >
                <span>Contacto</span>
                <span className="text-[14px] text-[var(--text-secondary)]">↗</span>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="text-[16px] text-[var(--text-secondary)] font-normal hover:text-[var(--text-primary)] transition-colors flex items-center justify-between py-1"
              >
                <span>GitHub</span>
                <span className="text-[14px]">↗</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="text-[16px] text-[var(--text-secondary)] font-normal hover:text-[var(--text-primary)] transition-colors flex items-center justify-between py-1"
              >
                <span>LinkedIn</span>
                <span className="text-[14px]">↗</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
