import type { Metadata } from "next";
import { VideoBanner } from "@/components/banners";

export const metadata: Metadata = { title: "ALPHA PRJCT ELITE" };

export default function ServicesElitePage() {
  return (
    <>
      <VideoBanner src="/assets/elite-banner.mp4" />
      <div className="page-service">
        <main className="container-service">
          <main className="service">
            <p>
              ✅ 2 Videochiamate 1 a 1 con Vincenzo dove ti darò il BLUEPRINT
              personalizzato su misura per te
              <br />
              ✅ 3 videochiamate di gruppo dal vivo ogni settimana con Vincenzo
              <br />
              ✅ Supporto 1 a 1 con Vincenzo
              <br />
              ✅ Accesso a tutte le chiamate elite fatte fino ad oggi
              <br />
              ✅ Ti insegnerò come generare +3k in un mese con il tuo servizio
              <br />
              ✅ Tutti i corsi di ALPHA PRJCT V1/V2/V3 completo accesso A VITA
              <br />
              ✅ Formazione Creetor Protocol accesso A VITA
              <br />
              ✅ Tutte le video chiamate registrate V1/V2/V3 a VITA
              <br />
              ✅ Template Notion ESCLUSIVO ALPHA PRJCT ELITE
              <br />
              <br />
              ⚜️ Notorietà e visibilità sul profilo di Vincenzo da +25k Follower
              <br />
              ⚜️ Live esclusiva con vincenzo
              <br />
              ⚜️ Supporto 24/7 su Whatsapp
              <br />
              🎁 SOS CALL in caso di emergenza
              <br />
              🎁 Accesso a tutti i nuovi lanci nelle fasi: V1/V2/V3
              <br />
              <br />
              💬 DM: “V3”
            </p>
          </main>
        </main>
      </div>
    </>
  );
}
