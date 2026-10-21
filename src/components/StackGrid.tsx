import Image from "next/image";
import { STACK_ITEMS } from "@/config/badges";

export default function StackGrid() {
  return (
    <div className="w-full max-w-[760px] mx-auto px-6 sm:px-10">
      <div className="mb-8 flex items-baseline justify-between">
        <h2
          id="stack-heading"
          className="text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-[var(--text-primary)]"
        >
          Stack
        </h2>
        <span className="font-mono text-[11px] text-[var(--text-secondary)] uppercase tracking-widest">
          0{STACK_ITEMS.length}
        </span>
      </div>

      {/* Icon-only grid (zero visible labels, mono tooltip on hover/focus) */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-4 sm:gap-5 justify-items-center">
        {STACK_ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            title={item.name}
            className="group/stack relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl 
                       bg-[var(--bg-surface)]/60 text-[var(--text-secondary)]
                       hover:text-[var(--accent)] focus-visible:text-[var(--accent)]
                       focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]
                       transition-all duration-200 hover:scale-105 active:scale-95"
          >
            {item.icon ? (
              <Image
                src={item.icon}
                alt={item.name}
                width={26}
                height={26}
                unoptimized
                style={{ width: "auto", height: "auto" }}
                className="object-contain max-w-[24px] max-h-[24px] grayscale opacity-75 group-hover/stack:grayscale-0 group-hover/stack:opacity-100 group-focus-visible/stack:grayscale-0 group-focus-visible/stack:opacity-100 transition-all duration-200"
              />
            ) : (
              <svg
                viewBox={item.viewBox || "0 0 24 24"}
                fill="currentColor"
                aria-hidden="true"
                className="w-6 h-6 opacity-80 group-hover/stack:opacity-100 transition-opacity duration-200"
              >
                <path d={item.svgPath} />
              </svg>
            )}

            {/* Floating Monospace Tooltip */}
            <span
              aria-hidden="true"
              className="font-mono pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 
                         opacity-0 group-hover/stack:opacity-100 group-focus-visible/stack:opacity-100 
                         transition-opacity duration-150 px-2 py-0.5 rounded bg-[var(--bg-surface)] 
                         text-[var(--text-primary)] text-[10px] tracking-tight whitespace-nowrap shadow-md z-30"
            >
              {item.name}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
