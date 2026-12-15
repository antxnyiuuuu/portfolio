export interface Link {
  label: string;
  href: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  assignment: {
    name: string;
    highlights: string[];
  };
}

export interface Project {
  name: string;
  context: string;
  description: string;
  stack: string[];
  href?: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Milestone {
  title: string;
  institution: string;
  period: string;
  detail: string;
}

export const profile = {
  name: "Antony Chaguamate",
  role: "Desarrollador Full-Stack",
  location: "Quito, Ecuador",
  email: "antonychaguamate@gmail.com",
  intro:
    "Construyo software para sistemas financieros críticos: core bancario, tarjetas, crédito y procesos batch. Me gusta que lo complejo se sienta simple, tanto en la arquitectura como en la interfaz.",
  links: {
    github: { label: "GitHub", href: "https://github.com/antxnyiuuuu" },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/antony-chaguamate-36ba00442",
    },
  },
} as const;

export const metrics: Metric[] = [
  { value: "35", label: "entidades financieras con control de sesiones" },
  { value: "32 bits", label: "de estados combinados por cuenta y producto" },
  { value: "9.30", label: "promedio general en Desarrollo de Software" },
  { value: "~1.000", label: "asistentes en un evento cuya web construí" },
];

export const experience: Role = {
  company: "ClearMinds Consultores · Kotka Software Developments",
  title: "Desarrollador Full-Stack Junior",
  period: "Sept. 2025 — Actualidad",
  location: "Quito, Ecuador",
  summary:
    "Plataformas web empresariales para clientes de la consultora y herramientas internas. Asignado de forma presencial a Captec, en un equipo de unos 12 especialistas, para desarrollar y estabilizar soluciones de core bancario, gestión de tarjetas y core crédito.",
  assignment: {
    name: "Captec — Core bancario, tarjetas y crédito",
    highlights: [
      "Diseñé e implementé el control de sesiones concurrentes (lease control) para 35 entidades financieras con Spring Boot, Angular y migraciones Flyway.",
      "Diseñé una arquitectura de estados con máscara de bits de 32 bits para manejar estados combinados en cuentas y productos financieros.",
      "Implementé un proxy de caché en el borde con Cloudflare Workers y Supabase Storage para servir branding y plantillas HTML en entornos multi-tenant.",
      "Desarrollé y mantengo procesos batch nocturnos de contabilidad, maduración de cartera, compensación y reportería regulatoria en Jaspersoft.",
      "Integré microservicios Spring Boot, servicios REST y SOAP y mensajería ISO 8583 (jPOS) con SQL Server y T-SQL para la emisión de tarjetas de crédito.",
      "Implementé autenticación y autorización con OAuth 2.0, JWT y RBAC, con secretos centralizados en AWS Secrets Manager.",
      "Gestioné despliegues en Docker y Kubernetes con observabilidad en Grafana, Prometheus, Loki y Tempo.",
      "Estabilicé servicios en producción con análisis en SonarQube, pipelines de Jenkins y refactorizaciones con foco en seguridad.",
    ],
  },
};

export const projects: Project[] = [
  {
    name: "Warmi Power Fest",
    context: "Evento · ~1.000 asistentes",
    description:
      "Landing oficial del evento y un portal interactivo para reservar stands sobre un mapa.",
    stack: ["React", "Vercel"],
    href: "https://wpowerfest.com",
  },
  {
    name: "Gestión documental con firma electrónica",
    context: "Proyecto de titulación · 9/10",
    description:
      "Genera, firma, valida y muestra certificados académicos y administrativos, con acceso por cédula.",
    stack: ["React", "TypeScript", "Node.js", "Prisma", "PostgreSQL"],
  },
  {
    name: "Hackathon KrakeDev",
    context: "Registro de participantes",
    description:
      "Plataforma de inscripción con un panel de administración privado que exporta directo a Excel.",
    stack: ["Next.js", "Tailwind CSS", "Supabase"],
  },
  {
    name: "MichiMoney",
    context: "Billetera digital · co-desarrollo",
    description:
      "Frontend con paneles de usuario y administrador, gestión de participantes y validación de formularios.",
    stack: ["React", "Vite", "Tailwind CSS", "Formik", "Yup"],
  },
  {
    name: "MichiVial",
    context: "Videojuego educativo móvil",
    description:
      "Interfaz móvil organizada por niveles, construida sobre componentes reutilizables.",
    stack: ["React Native", "Expo", "Gluestack UI", "NativeWind"],
  },
  {
    name: "Instituto MOVILIS",
    context: "Sitio institucional",
    description: "Landing institucional optimizada para buscadores.",
    stack: ["Next.js", "SEO"],
  },
  {
    name: "CRM de ventas",
    context: "Herramienta interna · ClearMinds",
    description:
      "Repositorio y arquitectura del CRM con el que la consultora lleva su gestión comercial.",
    stack: ["Arquitectura", "Full-stack"],
  },
  {
    name: "Auditoría de commits con IA",
    context: "Automatización interna",
    description:
      "Scripts que revisan commits en GitLab y llevan el registro de horas a Excel apoyándose en modelos de lenguaje.",
    stack: ["Python", "GitLab API", "LLMs"],
  },
];

export const skills: SkillGroup[] = [
  {
    name: "Lenguajes",
    items: ["Java", "TypeScript", "JavaScript", "Python", "T-SQL", "PL/pgSQL", "Dart"],
  },
  {
    name: "Frontend",
    items: ["React", "Next.js", "Angular", "Vite", "Tailwind CSS", "shadcn/ui", "RxJS"],
  },
  {
    name: "Backend",
    items: [
      "Spring Boot",
      "Spring Security",
      "jPOS · ISO 8583",
      "Node.js",
      "Express",
      "Prisma",
      "REST · SOAP",
      "Flyway",
    ],
  },
  {
    name: "Datos",
    items: ["SQL Server", "PostgreSQL", "MySQL", "Redis", "Supabase"],
  },
  {
    name: "Cloud y DevOps",
    items: [
      "AWS",
      "Cloudflare Workers",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Vercel",
      "Grafana · Prometheus",
    ],
  },
  {
    name: "Seguridad y calidad",
    items: ["OAuth 2.0", "JWT", "RBAC", "Gestión de secretos", "SonarQube", "Clean Code"],
  },
  {
    name: "Móvil",
    items: ["React Native", "Expo", "Flutter"],
  },
  {
    name: "IA aplicada",
    items: ["Diseño de prompts", "Skills", "MCP", "APIs de LLMs"],
  },
];

export const education: Milestone[] = [
  {
    title: "Tecnólogo Superior en Desarrollo de Software",
    institution: "Instituto Superior Tecnológico MOVILIS",
    period: "2026",
    detail: "Promedio 9.30/10 y 96% en el examen complexivo.",
  },
  {
    title: "Programa Full-Stack · 10 módulos",
    institution: "KrakeDev",
    period: "2024 — 2026",
    detail: "Angular, Node.js, Docker, Java, Flutter, Clean Code y arquitectura limpia.",
  },
  {
    title: "Ingeniería en Sistemas · semestres iniciales",
    institution: "Universidad Central del Ecuador",
    period: "Hasta 2026",
    detail: "Nivelación y primeros semestres de la carrera.",
  },
  {
    title: "AWS Certified AI Practitioner",
    institution: "Amazon Web Services",
    period: "En preparación",
    detail: "Estudio activo para la certificación.",
  },
];

export const community: Milestone[] = [
  {
    title: "Tutor voluntario · Gen Programador",
    institution: "KrakeDev",
    period: "2026",
    detail: "Acompañé a participantes resolviendo algoritmos y ejercicios prácticos.",
  },
  {
    title: "NASA Space Apps Challenge",
    institution: "Equipo KrakeSpace",
    period: "2026",
    detail: "Hackathon internacional construyendo soluciones con datos abiertos.",
  },
];

export const navigation: Link[] = [
  { label: "Experiencia", href: "#experiencia" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Formación", href: "#formacion" },
  { label: "Contacto", href: "#contacto" },
];
