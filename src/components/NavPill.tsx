"use client";

import { useState, useEffect } from "react";
import { SITE_CONFIG } from "@/config/site";

interface NavPillProps {
  brandName?: string;
  className?: string;
}

export default function NavPill({
  brandName = SITE_CONFIG.brandName,
  className = "fixed top-5 left-1/2 -translate-x-1/2 z-50",
}: NavPillProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <nav
        aria-label="Navegación principal"
        className={`${className} 
                   w-[min(92vw,580px)]
                   flex items-center justify-between 
                   px-4 sm:px-5 py-2 
                   rounded-[16px] bg-[var(--bg-glass)] backdrop-blur-md saturate-150 shadow-[0_8px_30px_rgba(0,0,0,0.25)] border border-white/10
                   select-none transition-all duration-300`}
      >
        <a
          href="#top"
          className="text-[15px] leading-none text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors font-medium tracking-[-0.015em] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] rounded px-1 py-0.5 shrink-0"
        >
          {brandName}
          <span aria-hidden="true" className="text-[var(--accent)] font-mono">
            _
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden sm:flex items-center gap-1">
          <a
            href="#projects"
            className="text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-white/5 px-2.5 py-1 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
          >
            Proyectos
          </a>
          <a
            href="#stack"
            className="text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-white/5 px-2.5 py-1 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
          >
            Stack
          </a>
          <a
            href="#contact"
            className="text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-white/5 px-2.5 py-1 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
          >
            Contacto
          </a>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Toggle Button (Día / Noche) */}
          <button
            type="button"
            aria-label={
              theme === "dark" ? "Cambiar a modo día" : "Cambiar a modo noche"
            }
            title={theme === "dark" ? "Modo día" : "Modo noche"}
            onClick={toggleTheme}
            className="flex items-center justify-center w-8 h-8 rounded-[10px] 
                       bg-transparent text-[var(--text-primary)]
                       hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]
                       transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <svg
                className="w-4 h-4 transition-transform duration-200 hover:rotate-45"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="1.75"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg
                className="w-4 h-4 transition-transform duration-200 hover:-rotate-12"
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
            href={`mailto:${SITE_CONFIG.email}`}
            aria-label="Contactar por correo"
            title="Contacto"
            className="flex items-center justify-center w-8 h-8 rounded-[10px] 
                       bg-transparent text-[var(--text-primary)]
                       hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]
                       transition-colors"
          >
            <svg
              className="w-4 h-4"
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
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex flex-col justify-center items-center gap-[4px] w-7 h-7 rounded-[8px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] cursor-pointer"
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
          className="fixed inset-0 z-40 bg-[var(--bg-canvas)]/80 backdrop-blur-sm flex items-start justify-center pt-20"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="w-[min(90vw,340px)] rounded-[24px] bg-[var(--bg-surface)] shadow-2xl p-6 flex flex-col gap-3 select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href="#projects"
              onClick={() => setIsOpen(false)}
              className="text-[15px] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors font-normal flex items-center justify-between py-1"
            >
              <span>Proyectos</span>
              <span className="font-mono text-[12px] text-[var(--text-secondary)]">
                01
              </span>
            </a>
            <a
              href="#stack"
              onClick={() => setIsOpen(false)}
              className="text-[15px] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors font-normal flex items-center justify-between py-1"
            >
              <span>Stack</span>
              <span className="font-mono text-[12px] text-[var(--text-secondary)]">
                02
              </span>
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="text-[15px] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors font-normal flex items-center justify-between py-1"
            >
              <span>Contacto</span>
              <span className="font-mono text-[12px] text-[var(--text-secondary)]">
                03
              </span>
            </a>
            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="text-[15px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors font-normal flex items-center justify-between py-1"
            >
              <span>GitHub</span>
              <span className="font-mono text-[12px]">↗</span>
            </a>
            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="text-[15px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors font-normal flex items-center justify-between py-1"
            >
              <span>LinkedIn</span>
              <span className="font-mono text-[12px]">↗</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
