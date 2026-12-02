import { createLucideIcon } from "lucide-react";
import NavPill from "@/components/NavPill";
import AvatarShowcase from "@/components/AvatarShowcase";
import ProjectCollage from "@/components/ProjectCollage";
import StackGrid from "@/components/StackGrid";
import ColombiaClock from "@/components/ColombiaClock";
import ScrollBlurHero from "@/components/ScrollBlurHero";
import { SITE_CONFIG } from "@/config/site";

const Github = createLucideIcon("Github", [
  [
    "path",
    {
      d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
      key: "github-body",
    },
  ],
  ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "github-tail" }],
]);

const Linkedin = createLucideIcon("Linkedin", [
  [
    "path",
    {
      d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
      key: "linkedin-arch",
    },
  ],
  ["rect", { width: "4", height: "12", x: "2", y: "9", key: "linkedin-bar" }],
  ["circle", { cx: "4", cy: "4", r: "2", key: "linkedin-dot" }],
]);

export default function Home() {
  return (
    <div
      id="top"
      className="min-h-screen w-full flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200"
    >
      {/* Floating Global Navbar */}
      <NavPill brandName={SITE_CONFIG.brandName} />

      <main className="relative flex flex-col flex-1 w-full">
        {/* Sección 1 (100vh): Color diferenciado (--bg-hero) + Desenfoque progresivo al hacer scroll */}
        <ScrollBlurHero>
          <div className="flex-1 flex flex-col items-center justify-center w-full">
            <AvatarShowcase />
          </div>

          {/* Minimal Scroll Indicator */}
          <a
            href="#projects"
            aria-label="Desplazarse a la sección de proyectos"
            className="group flex flex-col items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] rounded px-3 py-1.5"
          >
            <span className="font-mono text-[11px] tracking-widest uppercase opacity-75 group-hover:opacity-100 transition-opacity">
              Proyectos
            </span>
            <span
              aria-hidden="true"
              className="font-mono text-[13px] tracking-widest text-[var(--accent)] cursor-blink"
            >
              ↓
            </span>
          </a>
        </ScrollBlurHero>

        {/* Contenedor de las siguientes secciones (100vh cada una) que se desliza suavemente sobre el Hero */}
        <div className="relative z-10 w-full bg-[var(--bg-canvas)] rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.35)] transition-colors duration-300">
          {/* Sección 2: Collage ordenado de proyectos en video */}
          <div className="py-12 sm:py-20 w-full flex flex-col justify-center">
            <ProjectCollage />
          </div>

          {/* Sección 3 (100vh): Stack Tecnológico */}
          <section
            id="stack"
            aria-labelledby="stack-heading"
            className="min-h-screen w-full flex flex-col items-center justify-center py-20"
          >
            <StackGrid />
          </section>

          {/* Sección 4 (100vh): Contacto Final + Footer en la base */}
          <section
            id="contact"
            aria-label="Contacto"
            className="min-h-screen w-full flex flex-col justify-between pt-20"
          >
            <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-[42px] sm:text-[64px] md:text-[76px] font-medium tracking-[-0.03em] leading-none text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-xl px-4 py-2"
              >
                Hablemos <span aria-hidden="true">→</span>
              </a>

              <div className="mt-8 flex items-center justify-center gap-6">
                <a
                  href={SITE_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="p-2.5 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] transition-colors"
                >
                  <Github className="w-5 h-5" strokeWidth={1.75} />
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="p-2.5 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] transition-colors"
                >
                  <Linkedin className="w-5 h-5" strokeWidth={1.75} />
                </a>
              </div>
            </div>

            {/* Single-line Footer */}
            <footer className="w-full max-w-[1200px] mx-auto px-6 sm:px-10 py-8 flex items-center justify-between gap-4">
              <span className="font-mono text-[12px] text-[var(--text-secondary)] tracking-tight">
                © 2026 {SITE_CONFIG.name}
              </span>
              <ColombiaClock />
            </footer>
          </section>
        </div>
      </main>
    </div>
  );
}
