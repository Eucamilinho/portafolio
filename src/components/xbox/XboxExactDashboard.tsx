"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import "./XboxOneExact.css";
import { SITE_CONFIG } from "@/config/site";

export type FilterCategory = "todos" | "desarrollo" | "diseno" | "experimentos";

interface DashboardItem {
  id: number;
  name: string;
  category: "desarrollo" | "diseno" | "experimentos";
  image: string;
  background: string;
  isVideo?: boolean;
  projectUrl?: string;
}

interface FilterRectangle {
  id: number;
  key: FilterCategory;
  name: string;
  image: string;
  background: string;
}

const games: DashboardItem[] = [
  // ─── Jerson's Portfolio Projects ───
  {
    id: 10,
    name: "Coamtec (Web Platform)",
    category: "desarrollo",
    image: "/xbox/game-list/game-cover/coamtec-cover.jpg",
    background: "/xbox/categories/cat-desarrollo.jpg",
    projectUrl: "https://coamtec.com",
  },
  {
    id: 11,
    name: "Tarjeta Pokémon 3D",
    category: "experimentos",
    image: "/xbox/game-list/game-cover/pokemon-cover.jpg",
    background: "/xbox/categories/cat-experimentos.jpg",
    projectUrl: "https://pokemon-card-3d.vercel.app",
  },
  {
    id: 12,
    name: "App de Finanzas & Ahorro",
    category: "diseno",
    image: "/xbox/game-list/game-cover/ahorro-cover.jpg",
    background: "/xbox/categories/cat-diseno.jpg",
    projectUrl: "#",
  },
];

const rectangles: FilterRectangle[] = [
  {
    id: 101,
    key: "todos",
    name: "Explorar todos los proyectos",
    image: "/xbox/categories/cat-todos.jpg",
    background: "/xbox/categories/cat-todos.jpg",
  },
  {
    id: 102,
    key: "desarrollo",
    name: "Desarrollo & Stack Web",
    image: "/xbox/categories/cat-desarrollo.jpg",
    background: "/xbox/categories/cat-desarrollo.jpg",
  },
  {
    id: 103,
    key: "diseno",
    name: "Diseño UI/UX & Apps",
    image: "/xbox/categories/cat-diseno.jpg",
    background: "/xbox/categories/cat-diseno.jpg",
  },
  {
    id: 104,
    key: "experimentos",
    name: "Experimentos 3D & Shaders",
    image: "/xbox/categories/cat-experimentos.jpg",
    background: "/xbox/categories/cat-experimentos.jpg",
  },
];

export default function XboxExactDashboard() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("todos");
  const [clickedGameId, setClickedGameId] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isInside, setIsInside] = useState(false);
  const [time, setTime] = useState<Date | null>(null);

  const gridRef = useRef<HTMLDivElement>(null);
  const containerWrapperRef = useRef<HTMLDivElement>(null);
  const clickAudioRef = useRef<HTMLAudioElement | null>(null);

  // Filter games based on the active rectangle filter
  const filteredGames = useMemo(() => {
    if (activeFilter === "todos") return games;
    return games.filter((g) => g.category === activeFilter);
  }, [activeFilter]);

  const allItems = useMemo(() => [...games, ...rectangles], []);
  const selectedItem = allItems.find((item) => item.id === clickedGameId);

  useEffect(() => {
    try {
      clickAudioRef.current = new Audio("/xbox/Sounds/PS2 Select Sound(2).mp3");
    } catch {
      // Audio not supported in this environment
    }

    setTime(new Date());
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (gridRef.current && !gridRef.current.contains(event.target as Node)) {
        setClickedGameId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleGameClick = (id: number) => {
    setClickedGameId(id);
    if (clickAudioRef.current) {
      clickAudioRef.current.currentTime = 0;
      clickAudioRef.current.play().catch(() => {});
    }
  };

  const handleRectangleClick = (rect: FilterRectangle) => {
    setActiveFilter(rect.key);
    setClickedGameId(rect.id);
    if (clickAudioRef.current) {
      clickAudioRef.current.currentTime = 0;
      clickAudioRef.current.play().catch(() => {});
    }
  };

  const handleDoubleClick = (item: DashboardItem) => {
    if (item.projectUrl && item.projectUrl !== "#") {
      window.open(item.projectUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (containerWrapperRef.current) {
      const rect = containerWrapperRef.current.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      setIsInside(inside);
    }
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      id="projects"
      ref={containerWrapperRef}
      className="xbox-root"
    >
      <div
        className="xbox-background-wrapper"
        style={{
          backgroundImage: selectedItem ? `url('${selectedItem.background}')` : "none",
        }}
      >
        {/* Background Video: default particle video when no game is selected */}
        {!selectedItem && (
          <video
            className="xbox-background-video"
            autoPlay
            muted
            loop
            playsInline
            src="/xbox/Animated-Background/PlayStation 5 - Menu Background with particles.mp4"
          />
        )}

        {/* ─── Top Left: User Profile ─── */}
        <div className="xbox-user-header">
          <img
            src={SITE_CONFIG.ogImage || "/xbox/Profile-Pic/Pedrinho.jpg"}
            alt="User Profile"
            className="xbox-user-profile"
          />
          <span className="xbox-user-name">
            {SITE_CONFIG.name}シ 8-bit
          </span>
          <img
            src="/xbox/Icons/logo ultimate.png"
            alt="User Logo"
            className="xbox-user-logo"
          />
        </div>

        {/* ─── Top Center: 5 Xbox Icons (aligned with header) ─── */}
        <div className="xbox-top-icons">
          <img src="/xbox/Icons/icon1.png" alt="Icon 1" />
          <img src="/xbox/Icons/icon2.png" alt="Icon 2" />
          <img src="/xbox/Icons/icon3.png" alt="Icon 3" />
          <img src="/xbox/Icons/icon4.png" alt="Icon 4" />
          <img src="/xbox/Icons/icon5.png" alt="Icon 5" />
        </div>

        {/* ─── Top Right: Clock & Battery/Mic Icons ─── */}
        <div className="xbox-clock-container">
          <div className="xbox-clock-icons">
            <img src="/xbox/Icons/icon charging.png" alt="Charging Icon" />
            <img src="/xbox/Icons/microfone2.png" alt="Mic Icon" />
          </div>
          <div className="xbox-clock-text">
            {time ? time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "12:00"}
          </div>
        </div>

        {/* ─── Custom Glowing Green Cursor ─── */}
        {isInside && (
          <div
            className="xbox-custom-cursor"
            style={{
              left: `${cursorPos.x}px`,
              top: `${cursorPos.y}px`,
            }}
          />
        )}

        {/* ─── Center / Bottom Stage: Filtered Game Shelf + Interactive Filter Rectangles ─── */}
        <div className="xbox-container">
          {/* Row of Game Cards in Single Clean Horizontal Shelf */}
          <div className="xbox-game-grid" ref={gridRef}>
            {filteredGames.map((game) => (
              <div
                className={`xbox-game-card ${clickedGameId === game.id ? "selected" : ""}`}
                key={game.id}
                onClick={() => handleGameClick(game.id)}
                onDoubleClick={() => handleDoubleClick(game)}
              >
                <img src={game.image} alt={game.name} />
                {clickedGameId === game.id && (
                  <p>
                    {game.name}
                    {game.projectUrl && game.projectUrl !== "#" && (
                      <span style={{ display: "block", fontSize: "0.68rem", color: "#39ff88", marginTop: "2px" }}>
                        Doble clic para abrir ↗
                      </span>
                    )}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Row of 4 Filter Rectangles in Spanish */}
          <div className="xbox-rectangle-row">
            {rectangles.map((rect) => (
              <div
                className={`xbox-rectangle-card ${activeFilter === rect.key ? "selected" : ""}`}
                key={rect.id}
                onClick={() => handleRectangleClick(rect)}
                style={{ backgroundImage: `url('${rect.image}')` }}
              >
                <p>{rect.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
