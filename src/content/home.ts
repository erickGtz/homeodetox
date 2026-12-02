export type HomeServiceHighlight = {
  id: string;
  label: string;
  description: string;
  href: string;
  image?: string | null;
  imageLabel: string;
};

export type HomeValue = {
  title: string;
  description: string;
};

export const homeContent = {
  hero: {
    eyebrow: "Medicina Regenerativa · Homeopatía · Bienestar",
    title: "Soluciones homeopáticas y atención médica especializada",
    subtitle:
      "Consulta médica y terapias regenerativas. Explora nuestro catálogo de servicios, talleres y eventos médicos.", //agregar en e futuro y tienda oficial de productos homehopaticos
    image: {
      src: "/images/hero-inicio.jpeg",
      alt: "Frascos de vidrio con plantas medicinales secas",
    },
    actions: [
      {
        label: "Conocer servicios",
        href: "/servicios/consulta",
        variant: "outline-light" as const,
      },
    ],
  },
  services: {
    title: "Nuestros Servicios",
    subtitle:
      "\n\nYa sea que busques una consulta médica general o un tratamiento para aliviar el dolor crónico y reparar tejidos sin cirugía, estamos para acompañarte. Realizamos valoraciones clínicas integrales y tratamientos regenerativos en rodilla, cadera y columna, combinando ozonoterapia con terapias biológicas como plasma rico en plaquetas, concentrado de médula ósea y tejido adiposo.",
    items: [
      {
        id: "consulta",
        label: "Consulta",
        description: "Valoración médica personalizada y acompañamiento en tu proceso.",
        href: "/servicios/consulta",
        imageLabel: "Fotografía de una consulta médica",
      },
      {
        id: "infiltracion-rodillas",
        label: "Infiltración de rodillas",
        description: "Medicina regenerativa y terapia del dolor en rodilla, cadera y columna.",
        href: "/servicios/procedimientos#infiltracion-de-rodilla",
        image: "/images/servicios/infiltracion-rodillas.jpg",
        imageLabel: "Fotografía de una terapia guiada por ultrasonido",
      },
      {
        id: "ozonoterapia-rodillas",
        label: "Ozonoterapia en rodillas",
        description: "Medicina regenerativa y terapia del dolor en rodilla, cadera y columna.",
        href: "/servicios/procedimientos#ozonoterapia-rodilla",
        image: "/images/servicios/ozonoterapia-rodilla.jpg",
        imageLabel: "Fotografía de una terapia guiada por ultrasonido",
      },
      {
        id: "infiltracion-coxofemoral",
        label: "Infiltracion de articulación coxofemoral",
        description: "Medicina regenerativa y terapia del dolor en rodilla, cadera y columna.",
        href: "/servicios/procedimientos#infiltracion-coxofemoral",
        image: "/images/servicios/infiltracion-coxofemoral.jpg",
        imageLabel: "Fotografía de una terapia guiada por ultrasonido",
      },
      {
        id: "infiltracion-columna",
        label: "Infiltracion de columna lumbar",
        description: "Medicina regenerativa y terapia del dolor en rodilla, cadera y columna.",
        href: "/servicios/procedimientos#infiltracion-columna-lumbar",
        image: "/images/servicios/infiltracion-columna.jpg",
        imageLabel: "Fotografía de una terapia guiada por ultrasonido",
      },
      {
        id: "infiltracion-hiatosacro",
        label: "Infiltracion de hiato sacro",
        description: "Medicina regenerativa y terapia del dolor en rodilla, cadera y columna.",
        href: "/servicios/procedimientos#infiltracion-hiato-sacro",
        image: "/images/servicios/infiltracion-hiato.jpg",
        imageLabel: "Fotografía de una terapia guiada por ultrasonido",
      },
      {
        id: "ozonoterapia-columna",
        label: "Ozonoterapia columna lumbar",
        description: "Medicina regenerativa y terapia del dolor en rodilla, cadera y columna.",
        href: "/servicios/procedimientos#ozonoterapia-columna",
        image: "/images/servicios/ozonoterapia-columna.jpg",
        imageLabel: "Fotografía de una terapia guiada por ultrasonido",
      },
    ] satisfies HomeServiceHighlight[],
  },
  why: {
    eyebrow: "HomeoDetox",
    title: "¿Por qué HomeoDetox?",
    body: "Integramos medicina convencional, homeopatía y procedimientos guiados por imagen en un mismo plan de atención, con seguimiento cercano y explicaciones claras en cada etapa.",
    values: [
      {
        title: "Atención personalizada",
        description:
          "Cada plan se define después de una valoración completa, no con recetas genéricas.",
      },
      {
        title: "Procedimientos guiados por ultrasonido",
        description:
          "Mayor precisión en infiltraciones y bloqueos, con menos molestias para el paciente.",
      },
      {
        title: "Divulgación y seguimiento",
        description:
          "Publicamos contenido educativo y damos seguimiento después de cada procedimiento.",
      },
    ] satisfies HomeValue[],
    imageLabel: "Fotografía del consultorio",
    cta: { label: "Conócenos", href: "/nosotros" },
  } /*
  products: {
    eyebrow: "Catálogo",
    title: "¡Conoce nuestros productos!",
    description:
      "Muy pronto podrás conocer y adquirir nuestros productos homeopáticos desde el sitio. Mientras tanto, escríbenos para consultar disponibilidad.",
    label: "Ver catálogo",
    href: "/productos",
  },*/,
  events: {
    title: "Eventos",
    subtitle: "Cursos, talleres y seminarios de medicina integrativa.",
    empty: "Pronto publicaremos nuevos eventos.",
    cta: { label: "Ver todos los eventos", href: "/servicios/eventos" },
    labels: {
      previous: "Eventos anteriores",
      next: "Eventos siguientes",
      more: "Ver más",
      slide: "Evento {current} de {total}",
    },
  },
  blog: {
    title: "Del blog",
    subtitle: "Artículos y videos sobre hábitos, prevención y medicina integrativa.",
    empty: "Pronto publicaremos nuevas publicaciones.",
    cta: { label: "Ver todas las publicaciones", href: "/blog" },
  },
  faq: {
    title: "Preguntas frecuentes",
    cta: { label: "Ver todas las preguntas", href: "/faq" },
  },
  seo: {
    title: "Medicina integrativa y homeopatía en CDMX",
    description:
      "Consulta médica integrativa, terapias guiadas por ultrasonido, eventos y divulgación en HomeoDetox, Ciudad de México.",
  },
};
