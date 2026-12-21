import { localePath, type Locale, type ServiceKey } from "./i18n";

/** Contact form preselected on a topic (the form reads ?intent= and the #bericht anchor). */
export const contactIntent = (locale: Locale, intent: string) => `${localePath(locale, "contact")}?intent=${intent}#bericht`;

/** The action each service leads to: build a team, or a contact form on the right topic. */
export function serviceAction(locale: Locale, key: ServiceKey): string {
  if (key === "team") return localePath(locale, "builder");
  if (key === "ai") return contactIntent(locale, "ai");
  return contactIntent(locale, "advies");
}

/** "How can we help?" starters in the hero. */
export function starterHref(locale: Locale, target: string): string {
  if (target === "builder") return localePath(locale, "builder");
  return contactIntent(locale, target);
}
