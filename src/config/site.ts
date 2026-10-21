export interface SiteConfig {
  name: string;
  brandName: string;
  role: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
  email: string;
  now: {
    activity: string;
    status: string;
  };
  socials: {
    github: string;
    linkedin: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  name: "Jerson",
  brandName: "Jerson",
  role: "Diseño & Arquitectura Frontend",
  title: "Jerson — Diseño de Producto & Arquitectura Frontend",
  description:
    "Diseño de producto y arquitectura frontend. Creando experiencias digitales enfocadas en la simplicidad, la interacción y el detalle visual.",
  url: "https://jerson.dev",
  ogImage: "/avatars/avatar-6.png",
  email: "contacto@jerson.dev",
  now: {
    activity: "Construyendo interfaces interactivas",
    status: "Disponible para proyectos",
  },
  socials: {
    github: "https://github.com/Eucamilinho",
    // TODO: Reemplazar con la URL real de tu perfil de LinkedIn (ej. https://www.linkedin.com/in/jerson-...)
    linkedin: "https://www.linkedin.com/in/jerson",
  },
};
