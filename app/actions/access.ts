"use server";

import { cookies } from "next/headers";
import { ACCESS_AREAS, type AccessArea } from "@/lib/access-areas";
import {
  createSessionToken,
  isValidCode,
  SESSION_MAX_AGE_SECONDS,
  sessionCookieName,
} from "@/lib/auth";

export type LoginResult =
  { ok: true; redirectTo: string } | { ok: false; error: "invalid" | "server" };

/** Verifica il codice sul server e, se corretto, apre la sessione dell'area. */
export async function login(
  area: AccessArea,
  code: string,
): Promise<LoginResult> {
  if (
    !Object.hasOwn(ACCESS_AREAS, area) ||
    typeof code !== "string" ||
    code.length > 64
  ) {
    return { ok: false, error: "invalid" };
  }

  let valid: boolean;
  let token: string;
  try {
    valid = isValidCode(area, code);
    token = createSessionToken(area);
  } catch (error) {
    console.error(error);
    return { ok: false, error: "server" };
  }

  if (!valid) {
    // Rallenta i tentativi a raffica.
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { ok: false, error: "invalid" };
  }

  (await cookies()).set(sessionCookieName(area), token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
  return { ok: true, redirectTo: ACCESS_AREAS[area].homePath };
}
