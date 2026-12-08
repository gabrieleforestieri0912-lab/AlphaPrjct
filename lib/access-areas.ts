/**
 * Aree riservate del sito e quali pagine richiedono quale codice.
 * File condiviso tra server e client: non contiene segreti.
 */

export type AccessArea = "standard" | "business";

export const ACCESS_AREAS: Record<
  AccessArea,
  { homePath: string; loginPath: string }
> = {
  standard: { homePath: "/home", loginPath: "/" },
  business: { homePath: "/business", loginPath: "/business/access" },
};

/** Pagine aperte a tutti: i due moduli di accesso. */
const PUBLIC_PATHS = new Set(["/", "/business/access"]);

/** Pagine riservate a chi ha il codice ALPHA PRJCT standard. */
const STANDARD_ONLY_PATHS = new Set(["/home"]);

/** Pagine riservate a chi ha il codice della Business Room. */
const BUSINESS_ONLY_PATHS = new Set([
  "/business",
  "/item/business-info",
  "/courses/personal-brand-course",
  "/courses/video-call-v1",
  "/courses/video-call-v2",
]);

/**
 * Aree che danno accesso a `pathname` (ne basta una), oppure `null` se la
 * pagina è pubblica. Tutte le altre pagine sono condivise tra le due aree.
 */
export function areasAllowedFor(pathname: string): AccessArea[] | null {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (PUBLIC_PATHS.has(path)) return null;
  if (STANDARD_ONLY_PATHS.has(path)) return ["standard"];
  if (BUSINESS_ONLY_PATHS.has(path)) return ["business"];
  return ["standard", "business"];
}
