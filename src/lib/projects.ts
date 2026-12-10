import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "../i18n/ui";

/** Entry ids look like "en/expense-assistant"; the slug is the part after the language. */
export function slugOf(entry: CollectionEntry<"projects">): string {
  return entry.id.split("/").slice(1).join("/");
}

export function langOf(entry: CollectionEntry<"projects">): Lang {
  return entry.id.startsWith("es/") ? "es" : "en";
}

/** Projects of one language, in home-page order. */
export async function getProjects(lang: Lang) {
  const entries = await getCollection("projects", (entry) => langOf(entry) === lang);
  return entries.sort((a, b) => a.data.order - b.data.order);
}
