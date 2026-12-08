"use client";

import type { ReactNode } from "react";
import { Banner, type BannerLayout } from "@/components/banner-markup";
import { useIsBusiness } from "@/lib/use-is-business";

export function AdaptiveBannerClient({ layout }: { layout: BannerLayout }) {
  return <Banner layout={layout} video={useIsBusiness()} />;
}

/** Mostra i figli solo quando la pagina NON è aperta dall'area business. */
export function HiddenForBusinessClient({ children }: { children: ReactNode }) {
  return useIsBusiness() ? null : children;
}
