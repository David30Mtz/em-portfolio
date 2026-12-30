export type Locale = "es" | "en";

type LocalizedText = Record<Locale, string>;

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: LocalizedText;
  description: LocalizedText;
  cover: string;
  coverAlt: LocalizedText;
  technologies: readonly string[];
  year: string;
  featured: boolean;
  href?: string;
};

export const projects = [
  {
    slug: "vinyl-art",
    index: "01",
    title: "Vinyl Art León",
    category: {
      es: "Ingeniería full-stack · En desarrollo",
      en: "Full-stack engineering · In development",
    },
    description: {
      es: "Proyecto actualmente en desarrollo, orientado a integrar la presencia digital, la gestión comercial y la operación de una empresa de personalización automotriz. Caso de estudio completo próximamente.",
      en: "An ongoing project integrating the digital presence, commercial management and operations of an automotive customization business. Full case study coming soon.",
    },
    cover: "/images/projects/vinyl-art.webp",
    coverAlt: {
      es: "Interfaz pública de Vinyl Art LK-Wraps",
      en: "Vinyl Art LK-Wraps public website",
    },
    technologies: [
      "Next.js",
      "React",
      "Supabase",
      "PostgreSQL",
    ],
    year: "2026",
    featured: true,
    href: undefined,
  },
  {
    slug: "digital-experiences",
    index: "02",
    title: "Digital Experiences",
    category: {
      es: "Diseño interactivo",
      en: "Interactive design",
    },
    description: {
      es: "Experiencias digitales personalizadas que combinan narrativa, diseño editorial e interacción.",
      en: "Personalized digital experiences combining storytelling, editorial design and interaction.",
    },
    cover: "/images/projects/invitations.webp",
    coverAlt: {
      es: "Experiencia de invitación digital",
      en: "Interactive digital invitation experience",
    },
    technologies: [
      "React",
      "Motion",
      "CSS",
    ],
    year: "2026",
    featured: false,
  },
  {
    slug: "motion-engineered",
    index: "03",
    title: "Motion, engineered",
    category: {
      es: "Programación creativa",
      en: "Creative coding",
    },
    description: {
      es: "Animación programática, tipografía cinética y narrativa audiovisual mediante código.",
      en: "Programmatic animation, kinetic typography and audiovisual storytelling through code.",
    },
    cover: "/images/projects/project-time.webp",
    coverAlt: {
      es: "Fotograma de Project Time V3",
      en: "Frame from Project Time V3",
    },
    technologies: [
      "Remotion",
      "React",
      "FFmpeg",
    ],
    year: "2026",
    featured: false,
  },
] as const satisfies readonly Project[];