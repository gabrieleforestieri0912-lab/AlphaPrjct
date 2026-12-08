import { Suspense, type ReactNode } from "react";
import { Banner, type BannerLayout } from "@/components/banner-markup";
import {
  AdaptiveBannerClient,
  HiddenForBusinessClient,
} from "@/components/business-aware";

export { SiteBanner, VideoBanner } from "@/components/banner-markup";

/*
 * Le varianti business dipendono da `?source=business`, letto nel browser:
 * finché non è disponibile (pagine statiche) si mostra la variante standard.
 */

/**
 * Banner che diventa il video della Business Room quando la pagina è aperta
 * dall'area business, altrimenti mostra il logo.
 * `compact` usa il banner ridotto delle pagine dei corsi.
 */
export function AdaptiveBanner({
  layout = "default",
}: {
  layout?: BannerLayout;
}) {
  return (
    <Suspense fallback={<Banner layout={layout} video={false} />}>
      <AdaptiveBannerClient layout={layout} />
    </Suspense>
  );
}

/** Nasconde i figli quando la pagina è aperta dall'area business. */
export function HiddenForBusiness({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={children}>
      <HiddenForBusinessClient>{children}</HiddenForBusinessClient>
    </Suspense>
  );
}
