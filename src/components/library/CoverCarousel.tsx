"use client";

import { Project } from "@/config/projects";
import { GameCover } from "./GameCover";

interface CoverCarouselProps {
  projects: Project[];
  activeIndex: number;
  onSelectProject: (index: number) => void;
  onOpenProject: (project: Project) => void;
}

export default function CoverCarousel({
  projects,
  activeIndex,
  onSelectProject,
  onOpenProject,
}: CoverCarouselProps) {
  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Catálogo de proyectos 3D"
      className="relative w-full py-1 sm:py-3 flex flex-col items-center justify-center overflow-visible select-none"
    >
      {/* 3D Perspective Stage */}
      <div
        className="relative w-full max-w-[1550px] h-[clamp(330px,50vh,430px)] sm:h-[clamp(440px,62vh,720px)] flex items-center justify-center"
        style={{
          perspective: "1200px",
          perspectiveOrigin: "50% 48%",
        }}
      >
        {projects.map((project, index) => {
          const offset = index - activeIndex;
          const isActive = offset === 0;

          // Responsive horizontal translation factor based on offset
          let xPercent = 0;
          let zDistance = 0;
          let scale = 1;
          let rotateY = 0;
          let opacity = 1;
          let zIndex = 30;
          let pointerEvents: "auto" | "none" = "auto";

          if (offset === 0) {
            xPercent = 0;
            zDistance = 0;
            scale = 1;
            rotateY = 0;
            opacity = 1;
            zIndex = 30;
          } else if (offset === 1) {
            xPercent = 78;
            zDistance = -95;
            scale = 0.83;
            rotateY = -22;
            opacity = 0.88;
            zIndex = 20;
          } else if (offset === -1) {
            xPercent = -78;
            zDistance = -95;
            scale = 0.83;
            rotateY = 22;
            opacity = 0.88;
            zIndex = 20;
          } else if (offset === 2) {
            xPercent = 152;
            zDistance = -185;
            scale = 0.66;
            rotateY = -30;
            opacity = 0.55;
            zIndex = 10;
          } else if (offset === -2) {
            xPercent = -152;
            zDistance = -185;
            scale = 0.66;
            rotateY = 30;
            opacity = 0.55;
            zIndex = 10;
          } else {
            xPercent = offset > 0 ? 220 : -220;
            zDistance = -250;
            scale = 0.5;
            rotateY = offset > 0 ? -35 : 35;
            opacity = 0;
            zIndex = 0;
            pointerEvents = "none";
          }

          const style = {
            transform: `translate3d(${xPercent}%, 0px, ${zDistance}px) scale(${scale}) rotateY(${rotateY}deg)`,
            opacity,
            zIndex,
            pointerEvents,
            transition:
              "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform, opacity",
          };

          return (
            <div
              key={project.id}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform-gpu"
              style={style}
            >
              <GameCover
                project={project}
                isActive={isActive}
                onClick={() => {
                  if (isActive) {
                    onOpenProject(project);
                  } else {
                    onSelectProject(index);
                  }
                }}
              />
            </div>
          );
        })}
      </div>

      {/* ─── Ground Horizon & Reflective Stage Line ─── */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative w-[min(94vw,980px)] h-8 mt-2 flex flex-col items-center justify-start overflow-hidden"
      >
        {/* Horizon glowing seam */}
        <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-white/50 to-transparent shadow-[0_0_12px_rgba(255,255,255,0.4)]" />
        {/* Floor ambient fade */}
        <div className="w-full h-full bg-gradient-to-b from-white/10 to-transparent" />
      </div>
    </div>
  );
}
