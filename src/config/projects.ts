export type ProjectCategory = "Desarrollo" | "Diseño" | "Experimentos";
export type TabCategory = "Destacados" | "Todos" | "Desarrollo" | "Diseño" | "Experimentos";

export interface ProjectCoverTheme {
  primary: string;
  accent: string;
  spineColor: string;
  glowColor: string;
  pattern?: "grid" | "circuit" | "dots" | "waves";
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail: string;
  href: string;
  variant?: "elevated" | "dark";
  device?: "desktop" | "mobile";

  // Extended fields for 3D Game Library (NXE) Experience
  category: ProjectCategory;
  subCategory?: string;
  year: number | null; // TODO: Especificar año exacto de desarrollo/lanzamiento
  cover: string;
  technologies: string[];
  projectUrl: string; // TODO: Si es "#", se muestra como "Próximamente"
  featured: boolean;
  badgeText?: string;
  publisher?: string;
  theme: ProjectCoverTheme;
}

export const PROJECTS: Project[] = [
  {
    id: "coamtec",
    title: "Coamtec",
    description: "Plataforma corporativa de ingeniería y servicios digitales.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    thumbnail: "/projects/coamtec.mp4",
    href: "https://coamtec.com",
    variant: "elevated",
    device: "desktop",

    // Datos extendidos
    category: "Desarrollo",
    subCategory: "Fullstack Web Platform",
    year: null, // TODO: Añadir año de lanzamiento (ej. 2024)
    cover: "/projects/coamtec.mp4",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    projectUrl: "https://coamtec.com",
    featured: true,
    badgeText: "ENTERPRISE",
    publisher: "Coamtec Digital",
    theme: {
      primary: "#111827",
      accent: "#38bdf8",
      spineColor: "#0f172a",
      glowColor: "rgba(56, 189, 248, 0.4)",
      pattern: "grid",
    },
  },
  {
    id: "pokemon-card-3d",
    title: "Tarjeta Pokémon 3D",
    description: "Carta interactiva 3D con shaders holográficos en vivo.",
    tags: ["React", "Three.js", "GLSL"],
    thumbnail: "/projects/pokemon.mp4",
    href: "https://pokemon-card-3d.vercel.app",
    variant: "elevated",
    device: "desktop",

    // Datos extendidos
    category: "Experimentos",
    subCategory: "Interactive 3D / Shaders",
    year: null, // TODO: Añadir año de desarrollo (ej. 2024)
    cover: "/projects/pokemon.mp4",
    technologies: ["React", "Three.js", "WebGL", "GLSL Shaders"],
    projectUrl: "https://pokemon-card-3d.vercel.app",
    featured: true,
    badgeText: "EXP 3D",
    publisher: "Creative Lab",
    theme: {
      primary: "#1c1917",
      accent: "#f59e0b",
      spineColor: "#292524",
      glowColor: "rgba(245, 158, 11, 0.45)",
      pattern: "waves",
    },
  },
  {
    id: "app-mobile",
    title: "App de Finanzas & Ahorro",
    description: "Control inteligente de gastos personales y metas diarias.",
    tags: ["React Native", "TypeScript", "UI/UX"],
    thumbnail: "/projects/ahorro.mp4",
    href: "#",
    variant: "elevated",
    device: "mobile",

    // Datos extendidos
    category: "Diseño",
    subCategory: "Fintech & Mobile UX",
    year: null, // TODO: Añadir año de creación (ej. 2024)
    cover: "/projects/ahorro.mp4",
    technologies: ["React Native", "TypeScript", "Figma", "UI/UX"],
    projectUrl: "#", // TODO: Añadir URL oficial cuando esté disponible en stores
    featured: false,
    badgeText: "NATIVE APP",
    publisher: "Personal Finance",
    theme: {
      primary: "#064e3b",
      accent: "#10b981",
      spineColor: "#022c22",
      glowColor: "rgba(16, 185, 129, 0.4)",
      pattern: "circuit",
    },
  },
];
