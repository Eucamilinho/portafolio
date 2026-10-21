"use client";

import { useEffect, useState } from "react";

export default function ColombiaClock() {
  const [timeString, setTimeString] = useState<string>("--:--:-- COT");

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("es-CO", {
          timeZone: "America/Bogota",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setTimeString(`${formatted} COT`);
      } catch {
        setTimeString("UTC-5 COT");
      }
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="font-mono text-[12px] text-[var(--text-secondary)] tracking-tight">
      CO · {timeString}
    </span>
  );
}
