"use client";

import { useRef, useEffect } from "react";
import ProjectCard from "@/components/ProjectCard";
import { PROJECTS, Project } from "@/config/projects";

interface ProjectGalleryProps {
  projects?: Project[];
}

export default function ProjectGallery({
  projects = PROJECTS,
}: ProjectGalleryProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      // If mouse wheel has vertical movement and container overflows horizontally
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const maxScrollLeft = el.scrollWidth - el.clientWidth;
        if (maxScrollLeft > 4) {
          const atStart = el.scrollLeft <= 0 && e.deltaY < 0;
          const atEnd = el.scrollLeft >= maxScrollLeft - 4 && e.deltaY > 0;
          if (!atStart && !atEnd) {
            e.preventDefault();
            el.scrollBy({ left: e.deltaY, behavior: "auto" });
          }
        }
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <section
      id="projects"
      aria-label="Galería de proyectos"
      className="w-full relative"
    >
      {/* 
        Full-bleed horizontal scroll track:
        - Single horizontal row
        - 8px gap between cards (gap-2)
        - Snap scrolling for touch mobile
        - Custom smooth touch momentum
      */}
      <div
        ref={scrollContainerRef}
        className={`flex flex-row items-start gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory 
                   px-4 sm:px-8 py-2 
                   ${projects.length <= 1 ? "justify-center" : "justify-start"}
                   scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            priority={index === 0}
          />
        ))}
      </div>
    </section>
  );
}
