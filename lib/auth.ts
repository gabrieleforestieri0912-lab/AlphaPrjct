import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import type { AccessArea } from "@/lib/access-areas";

/**
 * Verifica dei codici e sessioni firmate, solo lato server.
 *
 * Variabili d'ambiente (vedi .env.example):
 * - ACCESS_CODE / BUSINESS_ACCESS_CODE: i codici in chiaro, oppure
 * - ACCESS_CODE_HASH / BUSINESS_ACCESS_CODE_HASH: il loro SHA-256 in esadecimale;
 * - SESSION_SECRET: chiave casuale (almeno 32 caratteri) per firmare i cookie.
 */

const CODE_ENV: Record<AccessArea, { plain: string; hash: string }> = {
  standard: { plain: "ACCESS_CODE", hash: "ACCESS_CODE_HASH" },
  business: {
    plain: "BUSINESS_ACCESS_CODE",
    hash: "BUSINESS_ACCESS_CODE_HASH",
  },
};

/** Durata della sessione dopo l'inserimento del codice. */
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24;

export function sessionCookieName(area: AccessArea): string {
  return `alpha_access_${area}`;
}

const sha256 = (text: string) => createHash("sha256").update(text).digest();

function safeEqual(a: Buffer, b: Buffer): boolean {
  return a.length === b.length && timingSafeEqual(a, b);
}

function expectedCodeHash(area: AccessArea): Buffer {
  const { plain, hash } = CODE_ENV[area];
  const code = process.env[plain];
  if (code) return sha256(code.trim());
  const hex = process.env[hash]?.trim().toLowerCase();
  if (hex && /^[0-9a-f]{64}$/.test(hex)) return Buffer.from(hex, "hex");
  throw new Error(
    `Variabile d'ambiente mancante: imposta ${plain} oppure ${hash}.`,
  );
}

function sessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "Variabile d'ambiente SESSION_SECRET mancante o più corta di 32 caratteri.",
    );
  }
  return secret;
}

export function isValidCode(area: AccessArea, code: string): boolean {
  return safeEqual(sha256(code.trim()), expectedCodeHash(area));
}

function sign(payload: string): string {
  return createHmac("sha256", sessionSecret()).update(payload).digest("hex");
}

/** Token di sessione `area.scadenza.firma`. */
export function createSessionToken(area: AccessArea, now = Date.now()): string {
  const payload = `${area}.${Math.floor(now / 1000) + SESSION_MAX_AGE_SECONDS}`;
  return `${payload}.${sign(payload)}`;
}

export function isValidSessionToken(
  area: AccessArea,
  token: string | undefined,
  now = Date.now(),
): boolean {
  if (!token) return false;
  const [tokenArea, expires, signature, ...rest] = token.split(".");
  if (
    rest.length ||
    tokenArea !== area ||
    !/^\d+$/.test(expires ?? "") ||
    !signature
  )
    return false;
  if (Number(expires) * 1000 <= now) return false;
  return safeEqual(
    Buffer.from(signature),
    Buffer.from(sign(`${tokenArea}.${expires}`)),
  );
}
