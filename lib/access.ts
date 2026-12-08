/**
 * Controllo del codice di accesso lato client (porting di Source/access.js,
 * Source/access-business.js e Source/env-config.js).
 *
 * Il codice inserito viene confrontato con un hash SHA-256 e, se corretto,
 * l'accesso viene ricordato in sessionStorage per la durata della sessione.
 */

export type AccessArea = "standard" | "business";

interface AccessAreaConfig {
  /** SHA-256 (hex) del codice di accesso corretto. */
  hash: string;
  /** Chiave sessionStorage che marca l'accesso concesso. */
  storageKey: string;
  /** Pagina da aprire dopo un accesso riuscito. */
  homePath: string;
}

export const ACCESS_AREAS: Record<AccessArea, AccessAreaConfig> = {
  standard: {
    hash: "01d010dda3b93dff4513396ffd6b577bd4599f75771cbfb5fc2b2e52b653ea2d",
    storageKey: "accessoConcesso",
    homePath: "/home",
  },
  business: {
    hash: "58f283469f0a094b7da3b00c509c9da7e3e875fbb4928935c84f70b471ddc4cf",
    storageKey: "accessoConcessoBusiness",
    homePath: "/business",
  },
};

export async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function isValidCode(
  area: AccessArea,
  code: string,
): Promise<boolean> {
  return (await sha256(code.trim())) === ACCESS_AREAS[area].hash;
}

export function hasAccess(area: AccessArea): boolean {
  return sessionStorage.getItem(ACCESS_AREAS[area].storageKey) === "true";
}

export function grantAccess(area: AccessArea): void {
  sessionStorage.setItem(ACCESS_AREAS[area].storageKey, "true");
}
