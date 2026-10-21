export interface ProfileBadge {
  id: string;
  name: string;
  category: "institution" | "tech";
  icon: string;
  href: string;
  description: string;
  fullName?: string;
  degree?: string;
  period?: string;
  summary?: string;
  skills?: string[];
}

export interface StackItem {
  id: string;
  name: string;
  href: string;
  icon?: string;
  svgPath?: string;
  viewBox?: string;
}

export const INSTITUTION_BADGES: ProfileBadge[] = [
  {
    id: "sena",
    name: "SENA",
    category: "institution",
    icon: "/icons/sena-badge.png",
    href: "https://www.sena.edu.co",
    description: "Servicio Nacional de Aprendizaje",
    fullName: "Servicio Nacional de Aprendizaje",
    degree: "Tecnología en Análisis y Desarrollo de Software",
    period: "Formación Tecnológica",
    summary:
      "Formación técnica y práctica orientada al análisis, diseño, desarrollo y despliegue de soluciones de software. Enfoque riguroso en bases de datos, lógica algorítmica, metodologías ágiles y estándares de calidad en código.",
    skills: [
      "Lógica de Programación",
      "Bases de Datos Relacionales",
      "Arquitectura de Software",
      "Metodologías Ágiles",
    ],
  },
  {
    id: "udes",
    name: "UDES",
    category: "institution",
    icon: "/icons/udes-badge.png",
    href: "https://udes.edu.co",
    description: "Universidad de Santander",
    fullName: "Universidad de Santander",
    degree: "Ingeniería de Sistemas",
    period: "Educación Superior Universitaria",
    summary:
      "Formación profesional integral en ciencias de la computación, fundamentos matemáticos, ingeniería de requerimientos, sistemas distribuidos e innovación tecnológica aplicada al desarrollo de software de alto impacto.",
    skills: [
      "Estructuras de Datos",
      "Ingeniería de Requerimientos",
      "Sistemas Distribuidos",
      "Innovación Tecnológica",
    ],
  },
];

export const TECH_BADGES: ProfileBadge[] = [
  {
    id: "react",
    name: "React",
    category: "tech",
    icon: "/icons/react.svg",
    href: "https://react.dev",
    description: "React",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "tech",
    icon: "/icons/javascript.svg",
    href: "https://developer.mozilla.org/es/docs/Web/JavaScript",
    description: "JavaScript",
  },
  {
    id: "python",
    name: "Python",
    category: "tech",
    icon: "/icons/python.svg",
    href: "https://www.python.org",
    description: "Python",
  },
];

export const STACK_ITEMS: StackItem[] = [
  {
    id: "react",
    name: "React 19",
    href: "https://react.dev",
    icon: "/icons/react.svg",
  },
  {
    id: "nextjs",
    name: "Next.js",
    href: "https://nextjs.org",
    viewBox: "0 0 24 24",
    svgPath:
      "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.5 6h1.5v8h-1.5V8zm-6.25 0h1.55l5.45 8.42V16h-1.45L9.75 8.95V16H8.25V8z",
  },
  {
    id: "typescript",
    name: "TypeScript",
    href: "https://www.typescriptlang.org",
    viewBox: "0 0 24 24",
    svgPath:
      "M3 3h18v18H3V3zm10.71 14.86c.5.88 1.51 1.55 3.09 1.55 1.6 0 2.8-.83 2.8-2.36 0-1.41-.81-2.04-2.25-2.66l-.42-.18c-.73-.31-1.04-.52-1.04-1.02 0-.41.31-.73.81-.73.48 0 .8.21 1.09.73l1.31-.87c-.55-.96-1.33-1.33-2.4-1.33-1.51 0-2.48.96-2.48 2.23 0 1.38.81 2.03 2.03 2.55l.42.18c.78.34 1.24.55 1.24 1.13 0 .48-.45.83-1.15.83-.83 0-1.31-.43-1.67-1.03l-1.38.8zM11 12.75H8v6.5H6.25v-6.5H3.25V11H11v1.75z",
  },
  {
    id: "javascript",
    name: "JavaScript",
    href: "https://developer.mozilla.org/es/docs/Web/JavaScript",
    icon: "/icons/javascript.svg",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    href: "https://tailwindcss.com",
    viewBox: "0 0 24 24",
    svgPath:
      "M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z",
  },
  {
    id: "python",
    name: "Python",
    href: "https://www.python.org",
    icon: "/icons/python.svg",
  },
  {
    id: "git",
    name: "Git",
    href: "https://git-scm.com",
    viewBox: "0 0 24 24",
    svgPath:
      "M21.62 11.108l-8.731-8.729a1.292 1.292 0 0 0-1.823 0L9.257 4.19l2.299 2.3a1.532 1.532 0 0 1 1.939 1.95l2.214 2.217a1.532 1.532 0 0 1 1.583 2.531c-.599.6-1.566.6-2.166 0a1.536 1.536 0 0 1-.337-1.662l-2.074-2.063v5.439a1.534 1.534 0 0 1 .404 2.488c-.6.599-1.566.599-2.166 0-.599-.6-.599-1.567 0-2.168.148-.147.32-.258.504-.331V9.393a1.523 1.523 0 0 1-.833-2.008L7.46 5.119l-5.08 5.079a1.294 1.294 0 0 0 0 1.825l8.731 8.729a1.292 1.292 0 0 0 1.823 0l8.686-8.689a1.292 1.292 0 0 0 0-1.955z",
  },
  {
    id: "figma",
    name: "Figma",
    href: "https://www.figma.com",
    viewBox: "0 0 24 24",
    svgPath:
      "M8.5 2h7a3.5 3.5 0 0 1 0 7h-3.5v3.5a3.5 3.5 0 1 1-3.5-3.5h3.5V2h-3.5a3.5 3.5 0 1 0 0 7h3.5v7h-3.5a3.5 3.5 0 1 0 3.5 3.5V16h-3.5a3.5 3.5 0 0 1 0-7h3.5V2z",
  },
];
