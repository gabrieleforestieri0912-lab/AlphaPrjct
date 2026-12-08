"use client";

import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { hasAccess, type AccessArea } from "@/lib/access";

// sessionStorage non notifica i cambi nella stessa scheda: basta leggerlo al render.
const subscribe = () => () => {};

/**
 * Mostra i contenuti solo se il codice di accesso dell'area è già stato
 * inserito in questa sessione, altrimenti rimanda a `redirectTo`.
 */
export function AccessGuard({
  area,
  redirectTo,
  children,
}: {
  area: AccessArea;
  redirectTo: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const allowed = useSyncExternalStore(
    subscribe,
    () => hasAccess(area),
    () => false,
  );

  useEffect(() => {
    if (!hasAccess(area)) router.replace(redirectTo);
  }, [area, redirectTo, router]);

  return allowed ? children : null;
}
