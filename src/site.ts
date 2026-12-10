import type { Lang } from "./i18n/ui";

type Localized = Record<Lang, string>;

/** Personal data and the parts of the home page that are not case studies. */
export const site = {
  name: "Frankly Bautista",
  email: "franklybautista476@gmail.com",
  github: "https://github.com/FranklyBautista",
  linkedin: "https://www.linkedin.com/in/frankly-bautista-684611360/",
  /** Put the PDFs in public/cv/ and set their paths here; the "Download CV" button shows up on its own. */
  cv: { en: null, es: null } as Record<Lang, string | null>,
};

export interface OtherProject {
  name: string;
  description: Localized;
  stack: string[];
  repo?: string;
  inProgress?: boolean;
}

export const otherProjects: OtherProject[] = [
  {
    name: "Expense Track",
    description: {
      en: "Full-stack expense manager where each user can only see and change their own data: REST API with per-user isolation, validation on every input and versioned migrations.",
      es: "Gestor de gastos full-stack donde cada usuario solo ve y modifica sus propios datos: API REST con aislamiento por usuario, validación en todas las entradas y migraciones versionadas.",
    },
    stack: ["TypeScript", "Express", "Prisma", "PostgreSQL", "React", "Docker Compose"],
    repo: "https://github.com/FranklyBautista/Expense-Track",
  },
  {
    name: "workflows_API",
    description: {
      en: "Backend API for internal company requests (purchases, refunds, time off): statuses, role-based approvals and a full audit trail of every action.",
      es: "API backend para solicitudes internas de una empresa (compras, reembolsos, vacaciones): estados, aprobaciones según el rol e historial de cada acción.",
    },
    stack: ["TypeScript", "Prisma", "Docker"],
    repo: "https://github.com/FranklyBautista/workflows_API",
    inProgress: true,
  },
];

export interface ExperienceItem {
  title: Localized;
  org: string;
  meta: Localized;
  description: Localized;
}

export const experience: ExperienceItem[] = [
  {
    title: { en: "Customer Service Representative", es: "Customer Service Representative" },
    org: "Foster (Foster USA)",
    meta: {
      en: "Remote from Venezuela · English-speaking team · Aug 2025 – Apr 2026",
      es: "Remoto desde Venezuela · equipo de habla inglesa · ago. 2025 – abr. 2026",
    },
    description: {
      en: "Customer support in English for the US branch of an Italian kitchen equipment manufacturer.",
      es: "Atención al cliente en inglés para la filial en EE. UU. de un fabricante italiano de equipos de cocina.",
    },
  },
  {
    title: {
      en: "Community service: cafeteria system",
      es: "Servicio comunitario: sistema de comedor",
    },
    org: "UNET",
    meta: { en: "San Cristóbal, Venezuela", es: "San Cristóbal, Venezuela" },
    description: {
      en: "Built and deployed the university cafeteria system, piloted with the cafeteria staff.",
      es: "Desarrollé y desplegué el sistema del comedor universitario, en piloto con el personal del comedor.",
    },
  },
  {
    title: { en: "B.Sc. in Computer Engineering", es: "Ingeniería Informática" },
    org: "Universidad Nacional Experimental del Táchira (UNET)",
    meta: { en: "8th semester (final year)", es: "8.º semestre (último año)" },
    description: {
      en: "Coursework in distributed systems, machine learning, neural networks and systems simulation.",
      es: "Materias de sistemas distribuidos, aprendizaje automático, redes neuronales y simulación de sistemas.",
    },
  },
];

export interface SkillGroup {
  label: Localized;
  /** A plain string when the list is the same in both languages. */
  items: string | Localized;
}

export const skills: SkillGroup[] = [
  { label: { en: "Languages", es: "Lenguajes" }, items: "Python, TypeScript, JavaScript, SQL" },
  {
    label: { en: "Backend", es: "Backend" },
    items: {
      en: "FastAPI, Node.js, Express, REST APIs, Telegram bots (aiogram), scheduled jobs (APScheduler), auth (JWT, HTTP-only cookies, Supabase Auth)",
      es: "FastAPI, Node.js, Express, APIs REST, bots de Telegram (aiogram), tareas programadas (APScheduler), autenticación (JWT, cookies HTTP-only, Supabase Auth)",
    },
  },
  {
    label: { en: "Databases", es: "Bases de datos" },
    items: {
      en: "PostgreSQL, Supabase (RLS, RPC, migrations), Prisma, SQLAlchemy, SQLite",
      es: "PostgreSQL, Supabase (RLS, RPC, migraciones), Prisma, SQLAlchemy, SQLite",
    },
  },
  {
    label: { en: "AI", es: "IA" },
    items: {
      en: "LLM integration with structured output (Gemini), evaluation sets, Claude Code",
      es: "Integración de LLM con salida estructurada (Gemini), sets de evaluación, Claude Code",
    },
  },
  {
    label: { en: "Frontend & desktop", es: "Frontend y escritorio" },
    items: "React, Next.js, Tailwind CSS, Expo (React Native), Electron",
  },
  {
    label: { en: "Quality & testing", es: "Calidad y pruebas" },
    items: "Pytest, pgTAP, Vitest, Playwright, Maestro",
  },
  {
    label: { en: "Tools", es: "Herramientas" },
    items: "Git/GitHub, GitHub Actions, Docker, Vercel, Railway, Linux",
  },
];
