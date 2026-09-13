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
    href: "#",
    variant: "elevated",
    device: "desktop",
  },
  {
    id: "studio-flow",
    title: "Studio Flow",
    description: "Plataforma SaaS interactiva con visualización de datos en tiempo real y arquitectura moderna.",
    thumbnail: "/projects/pokemon.mp4",
    href: "#",
    variant: "elevated",
    device: "desktop",
  },
  {
    id: "app-mobile",
    title: "App Móvil",
    description: "Aplicación móvil nativa con interfaz táctil y diseño centrado en el usuario.",
    thumbnail: "/projects/ahorro.mp4",
    href: "#",
    variant: "elevated",
    device: "mobile",
  },
];

