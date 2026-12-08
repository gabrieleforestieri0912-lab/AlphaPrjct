"use client";

import type { ReactNode } from "react";
import { BannerVideo } from "@/components/BannerVideo";
import { useIsBusiness } from "@/lib/use-is-business";

export type BannerLayout = "default" | "compact";

export function AdaptiveBannerClient({ layout }: { layout: BannerLayout }) {
  const isBusiness = useIsBusiness();

  if (layout === "compact") {
    return (
      <div className="banner-container">
        {isBusiness ? (
          <div className="banner-animated">
            <BannerVideo />
          </div>
        ) : (
          <div className="banner-static">
            <img src="/assets/alpha-prjct-wide.png" alt="ALPHA PRJCT Banner" />
          </div>
        )}
      </div>
    );
  }

  return isBusiness ? (
    <div className="container-video">
      <BannerVideo />
    </div>
  ) : (
    <div className="banner">
      <img src="/assets/alpha-prjct-wide.png" alt="ALPHA PRJCT Banner" />
    </div>
  );
}

/** Mostra i figli solo quando la pagina NON è aperta dall'area business. */
export function HiddenForBusinessClient({ children }: { children: ReactNode }) {
  return useIsBusiness() ? null : children;
}

/** Mostra i figli solo quando la pagina è aperta dall'area business. */
export function BusinessOnlyClient({ children }: { children: ReactNode }) {
  return useIsBusiness() ? children : null;
}
