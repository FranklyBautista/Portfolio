export const languages = { en: "English", es: "Español" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

export const ui = {
  en: {
    "meta.title": "Frankly Bautista · Backend Developer (Python & TypeScript)",
    "meta.description":
      "Portfolio of Frankly Bautista, a junior backend developer (Python & TypeScript) who ships projects to production.",
    "skip": "Skip to content",
    "nav.label": "Main",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "lang.label": "Language",
    "hero.hello": "Hi, I'm",
    "hero.role": "Backend Developer · Python & TypeScript",
    "hero.tagline":
      "I build backends that run in production: APIs, databases, scheduled jobs and LLM integrations, with tests and documented decisions.",
    "hero.location":
      "San Cristóbal, Venezuela · open to remote roles (LATAM / US time-zone overlap) and on-site",
    "hero.cta": "View projects",
    "hero.cv": "Download CV",
    "section.featured": "Featured projects",
    "section.data": "Data & Analytics",
    "section.other": "Other projects",
    "section.experience": "Experience & education",
    "section.skills": "Skills",
    "section.contact": "Contact",
    "contact.intro":
      "Have an opening, an internship or a project in mind? Send me a message and I'll get back to you soon.",
    "contact.email": "Email",
    "contact.location": "Location",
    "contact.locationText": "San Cristóbal, Venezuela · remote and on-site",
    "project.caseStudy": "Case study",
    "project.demo": "Try it",
    "project.video": "Demo video",
    "project.code": "Code",
    "project.stack": "Stack",
    "project.inProgress": "In progress",
    "project.back": "← All projects",
    "status.production": "In production",
    "status.live": "Live",
    "status.pilot": "Pilot",
  },
  es: {
    "meta.title": "Frankly Bautista · Desarrollador Backend (Python y TypeScript)",
    "meta.description":
      "Portfolio de Frankly Bautista, desarrollador backend junior (Python y TypeScript) que lleva sus proyectos a producción.",
    "skip": "Saltar al contenido",
    "nav.label": "Principal",
    "nav.projects": "Proyectos",
    "nav.experience": "Experiencia",
    "nav.skills": "Habilidades",
    "nav.contact": "Contacto",
    "lang.label": "Idioma",
    "hero.hello": "Hola, soy",
    "hero.role": "Desarrollador Backend · Python y TypeScript",
    "hero.tagline":
      "Construyo backends que funcionan en producción: APIs, bases de datos, tareas programadas e integraciones con LLM, con pruebas y decisiones documentadas.",
    "hero.location":
      "San Cristóbal, Venezuela · disponible para remoto (LATAM / horario de EE. UU.) y presencial",
    "hero.cta": "Ver proyectos",
    "hero.cv": "Descargar CV",
    "section.featured": "Proyectos destacados",
    "section.data": "Datos y analítica",
    "section.other": "Otros proyectos",
    "section.experience": "Experiencia y formación",
    "section.skills": "Habilidades",
    "section.contact": "Contacto",
    "contact.intro":
      "¿Tienes una vacante, unas prácticas o un proyecto en mente? Escríbeme y te respondo pronto.",
    "contact.email": "Email",
    "contact.location": "Ubicación",
    "contact.locationText": "San Cristóbal, Venezuela · remoto y presencial",
    "project.caseStudy": "Caso de estudio",
    "project.demo": "Probarlo",
    "project.video": "Video de demo",
    "project.code": "Código",
    "project.stack": "Stack",
    "project.inProgress": "En desarrollo",
    "project.back": "← Todos los proyectos",
    "status.production": "En producción",
    "status.live": "En línea",
    "status.pilot": "Piloto",
  },
} as const;

export type UiKey = keyof (typeof ui)["en"];

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** Path of a page in the given language: "/" + path for English, "/es/" + path for Spanish. */
export function localizedPath(lang: Lang, path = ""): string {
  const clean = path.replace(/^\/+/, "");
  return lang === defaultLang ? `/${clean}` : `/${lang}/${clean}`;
}
