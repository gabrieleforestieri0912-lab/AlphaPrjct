"use client";

import { useSearchParams } from "next/navigation";

/**
 * Le pagine condivise tra area standard e Business Room mostrano varianti
 * diverse quando vengono aperte dall'area business (`?source=business`).
 */
export function useIsBusiness(): boolean {
  return useSearchParams().get("source") === "business";
}
