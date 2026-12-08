import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Omega 3" };

export default function WarriorBodyOmega3Page() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">🐟Cos'è:</div>
        <div className="paragraph">
          Acidi grassi essenziali (EPA e DHA) presenti soprattutto nel pesce e
          in alcuni oli vegetali.
        </div>
        <div className="title-medium">📌 A cosa serve:</div>
        <div className="paragraph">
          Supporta cuore, cervello e articolazioni.
        </div>
        <div className="title-medium">⏳Dosaggio consigliato:</div>
        <div className="paragraph">
          1000–3000 mg di olio di pesce al giorno (con almeno 500 mg EPA+DHA).
        </div>
        <div className="title-medium">🥣 Quando assumerlo:</div>
        <div className="paragraph">Durante un pasto ricco di grassi.</div>
        <div className="title-medium">💪 Benefici:</div>
        <div className="paragraph">
          Migliora la salute cardiovascolare, riduce infiammazioni e sostiene la
          funzione cognitiva.
        </div>
        <div className="title-medium">
          💯Come riconoscere un prodotto di qualità:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">Alta concentrazione di EPA e DHA.</li>
          <li className="icon-list-item">
            Certificazione di purezza (assenza di metalli pesanti).
          </li>
        </ul>
        <div className="title-medium">
          ⚡️Titoli Prodotti Prozis consigliati:
        </div>
        <div className="paragraph">Omega-3 – 90 softgel</div>
      </div>
    </>
  );
}
