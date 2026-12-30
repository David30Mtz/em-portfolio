export const experiments = [
  {
    id: "001",
    slug: "project-time",
    title: "Project Time",
    category: {
      es: "Narrativa experimental",
      en: "Experimental storytelling",
    },
    duration: "01:24",
    poster: "/images/projects/project-time.webp",
    preview: "/videos/previews/project-time-preview.mp4",
    video: "/videos/project-time.mp4",
  },
  {
    id: "002",
    slug: "project-blah",
    title: "Project Blah",
    category: {
      es: "Tipografía cinética",
      en: "Kinetic typography",
    },
    duration: "00:15",
    poster: "/images/projects/project-blah.webp",
    preview: "/videos/previews/project-blah-preview.mp4",
    video: "/videos/project-blah.mp4",
  },
  {
    id: "003",
    slug: "vinyl-commercial",
    title: "Automotive Motion",
    category: {
      es: "Publicidad automotriz",
      en: "Automotive advertising",
    },
    duration: "00:15",
    poster: "/images/projects/vinyl-commercial.webp",
    preview: "/videos/previews/vinyl-commercial-preview.mp4",
    video: "/videos/vinyl-commercial.mp4",
  },
  {
    id: "004",
    slug: "vinyl-editorial",
    title: "Vinyl Editorial",
    category: {
      es: "Animación de marca",
      en: "Brand motion",
    },
    duration: "00:12",
    poster: "/images/projects/vinyl-editorial.webp",
    preview: "/videos/previews/vinyl-editorial-preview.mp4",
    video: "/videos/vinyl-editorial.mp4",
  },
] as const;

export type Experiment = (typeof experiments)[number];