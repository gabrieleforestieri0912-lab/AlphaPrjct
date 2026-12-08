"use client";

import { useState } from "react";
import { useIsBusiness } from "@/lib/use-is-business";

type Benefit = "wallpaper" | "prerelease";

const downloadLinkStyle = {
  color: "#fff",
  textDecoration: "underline",
} as const;
const thumbnailStyle = {
  maxWidth: "100px",
  height: "auto",
  display: "block",
  margin: "10px auto",
} as const;

/** Voci di "Vantaggi esclusivi" con il popup di dettaglio (ex script inline di Item/benefits.html). */
export function BenefitsMenu() {
  const isBusiness = useIsBusiness();
  const [open, setOpen] = useState<Benefit | null>(null);

  const show = (benefit: Benefit) => (event: React.MouseEvent) => {
    event.preventDefault();
    setOpen(benefit);
  };
  const close = () => setOpen(null);
  const visible = open ? { display: "block" } : undefined;

  return (
    <>
      <div className="main-container">
        <div className="muscle-group-cards">
          <div className="muscle-column red-tint">
            <a
              href="#"
              className="item-card red-tint"
              onClick={show("wallpaper")}
            >
              EXTRA: Sfondo Ufficiale
            </a>{" "}
            <a
              href="#"
              className="item-card red-tint"
              onClick={show("prerelease")}
            >
              Pre-lease
            </a>
          </div>
        </div>
      </div>
      <div className="overlay" style={visible} onClick={close}></div>
      <div className="popup" style={visible}>
        <div className="popup-content">
          <span className="close-button" onClick={close}>
            ×
          </span>
          <div>
            {open === "wallpaper" && (
              <>
                <h3>Sfondo Ufficiale</h3>
                <a
                  href="/assets/download.jpeg"
                  download="alpha_prjct_wallpaper.png"
                  style={downloadLinkStyle}
                >
                  <img
                    src="/assets/download.jpeg"
                    alt="Sfondo Ufficiale Alpha Prjct"
                    style={thumbnailStyle}
                  />
                  <p>Clicca sull'immagine per scaricare lo sfondo ufficiale!</p>
                </a>
                {isBusiness && (
                  <a
                    href="/assets/business-download.jpeg"
                    download="business_alpha_prjct_wallpaper.png"
                    style={{ ...downloadLinkStyle, marginTop: "15px" }}
                  >
                    <img
                      src="/assets/business-download.jpeg"
                      alt="Sfondo Ufficiale Business Alpha Prjct"
                      style={thumbnailStyle}
                    />
                    <p>Clicca per scaricare lo sfondo Business!</p>
                  </a>
                )}
              </>
            )}
            {open === "prerelease" && (
              <>
                <h3>Pre-release Esclusiva</h3>
                <p style={{ margin: "20px 0" }}>
                  Quando entri nella community hai un vantaggio reale: sei il
                  primo a sapere quando lancio qualcosa. Ricevi tutto in
                  anteprima, molto prima che lo comunichi su Instagram. Così, se
                  ci sono posti limitati, deadline o offerte a tempo, hai il
                  margine per organizzarti e non rischiare di rimanere tagliato
                  fuori come succede spesso ai ragazzi che mi seguono solo sui
                  social.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
