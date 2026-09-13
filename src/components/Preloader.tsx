"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [stage, setStage] = useState<"holding" | "opening" | "done">("holding");

  useEffect(() => {
    // Prevent scrolling while preloader is active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Hold closed momentarily, then trigger smooth vertical opening
    const openTimer = setTimeout(() => {
      setStage("opening");
      document.body.style.overflow = originalOverflow;
    }, 250);

    // Finish opening animation and unmount completely (1250ms)
    const doneTimer = setTimeout(() => {
      setStage("done");
    }, 1250);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  if (stage === "done") return null;

  const isOpening = stage === "opening";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden"
    >
      {/* 
        Panel Superior: Se desliza hacia ARRIBA (translate-y-[-100%])
        Strictly vertical opening: Top panel moves UP
      */}
      <div
        className={`absolute top-0 left-0 w-full h-[50vh] bg-[var(--bg-canvas)] 
                   border-b border-[var(--text-primary)]/5
                   transition-transform duration-[900ms] ease-[cubic-bezier(0.77,0,0.175,1)]
                   will-change-transform ${
                     isOpening ? "-translate-y-full" : "translate-y-0"
                   }`}
      />

      {/* 
        Panel Inferior: Se desliza hacia ABAJO (translate-y-[100%])
        Strictly vertical opening: Bottom panel moves DOWN
      */}
      <div
        className={`absolute bottom-0 left-0 w-full h-[50vh] bg-[var(--bg-canvas)] 
                   border-t border-[var(--text-primary)]/5
                   transition-transform duration-[900ms] ease-[cubic-bezier(0.77,0,0.175,1)]
                   will-change-transform ${
                     isOpening ? "translate-y-full" : "translate-y-0"
                   }`}
      />
    </div>
  );
}
