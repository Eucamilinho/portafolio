import Image from "next/image";
import { Project } from "@/config/projects";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export default function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const isVideo =
    project.thumbnail.endsWith(".mp4") || project.thumbnail.endsWith(".webm");
  const isMobile = project.device === "mobile";
  const isExternal =
    project.href.startsWith("http://") || project.href.startsWith("https://");

  const thumbnailContent = isMobile ? (
    /* Mobile App Showcase: Centered Floating Smartphone Mockup */
    <div className="relative w-full h-full flex items-center justify-center p-3 sm:p-5 overflow-hidden">
      {/* Soft ambient highlight behind phone */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)]" />

      {/* Floating Phone Frame */}
      <div className="relative h-full aspect-[9/19] rounded-[20px] sm:rounded-[26px] overflow-hidden 
                      shadow-[0_12px_32px_rgba(0,0,0,0.4)] border-[2.5px] sm:border-[3px] border-[#2c2c2e] 
                      bg-black flex items-center justify-center">
        {/* Dynamic Island */}
        <div className="pointer-events-none absolute top-1.5 sm:top-2 left-1/2 -translate-x-1/2 w-8 sm:w-11 h-2 sm:h-2.5 bg-black rounded-full z-20" />
        
        {/* Bottom Home Bar */}
        <div className="pointer-events-none absolute bottom-1 sm:bottom-1.5 left-1/2 -translate-x-1/2 w-10 sm:w-14 h-0.5 sm:h-1 bg-white/40 rounded-full z-20" />

        {isVideo ? (
          <video
            src={project.thumbnail}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />
        ) : (
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            unoptimized
            priority={priority}
            sizes="(max-width: 640px) 200px, 300px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        )}
      </div>
    </div>
  ) : isVideo ? (
    /* Desktop Web: Video Preview */
    <video
      src={project.thumbnail}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      className="w-full h-full object-cover rounded-[24px]"
    />
  ) : (
    /* Desktop Web: Image/GIF Preview */
    <Image
      src={project.thumbnail}
      alt={project.title}
      fill
      unoptimized
      priority={priority}
      sizes="(max-width: 640px) 92vw, 640px"
      className="object-cover rounded-[24px] transition-transform duration-300 group-hover:scale-[1.01]"
    />
  );

  return (
    <article
      id={project.id}
      className="flex flex-col shrink-0 snap-start select-none w-[min(90vw,560px)] sm:w-[540px] xl:w-[580px]"
    >
      {/* 
        Project Card Thumbnail:
        - Uniform 16:10 aspect ratio and 24px border radius for all cards
        - Desktop Web: Edge-to-edge browser presentation
        - Mobile App: Editorial showcase with floating smartphone mockup in center
      */}
      {isExternal ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block w-full aspect-[16/10] 
                     rounded-[24px] overflow-hidden 
                     bg-[var(--bg-surface)] 
                     transition-transform duration-200 active:scale-[0.985] cursor-pointer"
        >
          {thumbnailContent}
        </a>
      ) : (
        <div
          className="group relative block w-full aspect-[16/10] 
                     rounded-[24px] overflow-hidden 
                     bg-[var(--bg-surface)] 
                     transition-transform duration-200"
        >
          {thumbnailContent}
        </div>
      )}

      {/* 
        Typographic Meta Block:
        - 8px gap between thumbnail and title
        - 4px gap between title and description
        - Title: Inter 400 at 16px text-primary + ↗ arrow (if external) or app badge
        - Description: Inter 400 at 16px text-secondary
      */}
      <div className="flex flex-col mt-2">
        {isExternal ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-baseline gap-1 text-[16px] leading-[1.5] text-[var(--text-primary)] font-normal tracking-[-0.14px] hover:opacity-80 transition-opacity w-fit"
          >
            <span>{project.title}</span>
            <span className="text-[14px] leading-none select-none text-[var(--text-primary)]">↗</span>
          </a>
        ) : (
          <div className="inline-flex items-center gap-2 text-[16px] leading-[1.5] text-[var(--text-primary)] font-normal tracking-[-0.14px]">
            <span>{project.title}</span>
            <span className="text-[11px] leading-none px-2 py-0.5 rounded-full bg-[var(--text-primary)]/10 text-[var(--text-secondary)] font-normal">
              App Móvil
            </span>
          </div>
        )}

        <p className="mt-1 text-[16px] leading-[1.5] text-[var(--text-secondary)] font-normal tracking-[-0.14px] line-clamp-2">
          {project.description}
        </p>
      </div>
    </article>
  );
}
