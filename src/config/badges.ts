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
