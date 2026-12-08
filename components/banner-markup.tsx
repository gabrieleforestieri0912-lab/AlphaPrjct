import { BannerVideo } from "@/components/BannerVideo";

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

/** Banner ridotto delle pagine dei corsi: logo oppure video della Business Room. */
export function CompactBanner({ video }: { video: boolean }) {
  return (
    <div className="banner-container">
      {video ? (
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

export type BannerLayout = "default" | "compact";

/** Banner da mostrare per l'area business (`video`) o standard. */
export function Banner({
  layout,
  video,
}: {
  layout: BannerLayout;
  video: boolean;
}) {
  if (layout === "compact") return <CompactBanner video={video} />;
  return video ? <VideoBanner /> : <SiteBanner />;
}
