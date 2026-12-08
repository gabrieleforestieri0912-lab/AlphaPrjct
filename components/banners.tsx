import { Suspense, type ReactNode } from "react";
import { BannerVideo } from "@/components/BannerVideo";
import {
  AdaptiveBannerClient,
  BusinessOnlyClient,
  HiddenForBusinessClient,
  type BannerLayout,
} from "@/components/business-aware";

/** Banner con il logo ALPHA PRJCT. */
export function SiteBanner() {
  return (
    <div className="banner">
      <img src="/assets/alpha-prjct-wide.png" alt="ALPHA PRJCT Banner" />
    </div>
  );
}

/** Banner video (di default quello della Business Room). */
export function VideoBanner({ src }: { src?: string }) {
  return (
    <div className="container-video">
      <BannerVideo src={src} />
    </div>
  );
}

/**
 * Banner che diventa il video della Business Room quando la pagina è aperta
 * dall'area business (`?source=business`), altrimenti mostra il logo.
 * `compact` usa il banner ridotto delle pagine dei corsi.
 */
export function AdaptiveBanner({
  layout = "default",
}: {
  layout?: BannerLayout;
}) {
  const fallback =
    layout === "compact" ? (
      <div className="banner-container">
        <div className="banner-static">
          <img src="/assets/alpha-prjct-wide.png" alt="ALPHA PRJCT Banner" />
        </div>
      </div>
    ) : (
      <SiteBanner />
    );

  return (
    <Suspense fallback={fallback}>
      <AdaptiveBannerClient layout={layout} />
    </Suspense>
  );
}

export function HiddenForBusiness({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={children}>
      <HiddenForBusinessClient>{children}</HiddenForBusinessClient>
    </Suspense>
  );
}

export function BusinessOnly({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <BusinessOnlyClient>{children}</BusinessOnlyClient>
    </Suspense>
  );
}
