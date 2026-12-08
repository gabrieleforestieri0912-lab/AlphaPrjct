import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Ashagandia" };

export default function WarriorBodyAshagandiaPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">🌱 Cos'è:</div>
        <div className="paragraph">
          Erba adattogena usata nella medicina ayurvedica.
        </div>
        <div className="title-medium">📌 A cosa serve:</div>
        <div className="paragraph">
          Riduce lo stress, migliora energia e resistenza fisica.
        </div>
        <div className="title-medium">⏳Dosaggio consigliato:</div>
        <div className="paragraph">
          300–600 mg al giorno di estratto titolato al 5% conanolidi.
        </div>
        <div className="title-medium">🥣 Quando assumerla:</div>
        <div className="paragraph">
          Mattino o sera, in base alla tolleranza.
        </div>
        <div className="title-medium">💪 Benefici:</div>
        <div className="paragraph">
          Aumenta vitalità, riduce ansia e sostiene forza e massa muscolare.
        </div>
        <div className="title-medium">
          💯Come riconoscere un prodotto di qualità:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            Estratto titolato (es. KSM-66 o Sensoril).
          </li>
          <li className="icon-list-item">Assenza di additivi inutili.</li>
        </ul>
      </div>
    </>
  );
}
