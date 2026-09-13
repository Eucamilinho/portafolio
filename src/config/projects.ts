export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  href: string;
  variant?: "elevated" | "dark";
  device?: "desktop" | "mobile";
}

export const PROJECTS: Project[] = [
  {
    id: "coamtec",
    title: "Coamtec",
    description: "Plataforma web de ingeniería, soluciones tecnológicas y servicios digitales.",
    thumbnail: "/projects/coamtec.mp4",
    href: "https://coamtec.com",
    variant: "elevated",
    device: "desktop",
  },
  {
    id: "pokemon-card-3d",
    title: "Tarjeta Pokémon 3D",
    description: "Experiencia interactiva 3D con renderizado holográfico, física y efectos visuales en tiempo real.",
    thumbnail: "/projects/pokemon.mp4",
    href: "https://pokemon-card-3d.vercel.app",
    variant: "elevated",
    device: "desktop",
  },
  {
    id: "app-mobile",
    title: "App de Finanzas & Ahorro",
    description: "Aplicación móvil diseñada para la gestión inteligente del dinero personal, control de gastos e ingresos diarios y planificación de metas de ahorro.",
    thumbnail: "/projects/ahorro.mp4",
    href: "#",
    variant: "elevated",
    device: "mobile",
  },
];

