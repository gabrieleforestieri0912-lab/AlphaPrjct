import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_AREAS, areasAllowedFor } from "@/lib/access-areas";
import { isValidSessionToken, sessionCookieName } from "@/lib/auth";

/**
 * Protegge le pagine riservate prima che vengano servite: senza un cookie di
 * sessione valido si viene rimandati al modulo di accesso dell'area.
 */
export function proxy(request: NextRequest) {
  const areas = areasAllowedFor(request.nextUrl.pathname);
  if (!areas) return NextResponse.next();

  try {
    const allowed = areas.some((area) =>
      isValidSessionToken(
        area,
        request.cookies.get(sessionCookieName(area))?.value,
      ),
    );
    if (allowed) return NextResponse.next();
  } catch (error) {
    console.error(error);
  }

  const loginArea = areas.includes("standard") ? "standard" : "business";
  return NextResponse.redirect(
    new URL(ACCESS_AREAS[loginArea].loginPath, request.url),
  );
}

export const config = {
  // Esclude file statici, asset e i vecchi URL .html (reindirizzati da next.config.ts).
  matcher: ["/((?!_next/|assets/|favicon\\.ico|.*\\..*).*)"],
};
