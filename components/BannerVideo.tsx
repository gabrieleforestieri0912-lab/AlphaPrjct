"use client";

import { useEffect, useRef } from "react";

/**
 * Video di sfondo dei banner. `muted` viene impostato anche come proprietà
 * DOM: React non lo serializza nell'HTML del server e senza di esso i browser
 * bloccano l'autoplay.
 */
export function BannerVideo({
  src = "/assets/business-room-banner.mp4",
}: {
  src?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      // Autoplay bloccato dal browser: resta visibile il primo fotogramma.
    });
  }, [src]);

  return (
    <video ref={ref} className="video-banner" autoPlay muted loop playsInline>
      <source src={src} type="video/mp4" />
      Il tuo browser non supporta il video.
    </video>
  );
}
