"use client";

import { useEffect, useRef, ReactNode } from "react";

interface ScrollBlurHeroProps {
  children: ReactNode;
  header?: ReactNode;
}

export default function ScrollBlurHero({
  children,
  header,
}: ScrollBlurHeroProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateBlur = () => {
      const el = contentRef.current;
      if (!el) return;

      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;
      // Progress from 0 (top) to 1 (scrolled 1 full viewport height)
      const progress = Math.min(Math.max(scrollY / (vh * 0.85), 0), 1);

      const blurPx = (progress * 22).toFixed(2);
      const opacity = (1 - progress * 0.78).toFixed(3);
      const scale = (1 - progress * 0.08).toFixed(3);
      const translateY = (progress * -28).toFixed(1);

      el.style.filter = progress > 0.005 ? `blur(${blurPx}px)` : "none";
      el.style.opacity = opacity;
      el.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
      el.style.visibility = progress >= 0.98 ? "hidden" : "visible";
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateBlur);
      }
    };

    updateBlur();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      aria-label="Presentación principal"
      className="sticky top-0 z-0 h-screen w-full bg-[var(--bg-hero)] overflow-hidden transition-colors duration-300"
    >
      {header}
      <div
        ref={contentRef}
        className="w-full h-full flex flex-col items-center justify-between pt-20 pb-8 px-4 will-change-[filter,transform,opacity]"
      >
        {children}
      </div>
    </section>
  );
}
