import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "EAA" };

export default function WarriorBodyEaaPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">🧨Cos'è:</div>
        <div className="paragraph">
          Insieme di aminoacidi che il corpo non può produrre da solo.
        </div>
        <div className="title-medium">📌 A cosa serve:</div>
        <div className="paragraph">
          Stimola la sintesi proteica e favorisce il recupero muscolare.
        </div>
        <div className="title-medium">⏳Dosaggio consigliato:</div>
        <div className="paragraph">5–10 g al giorno.</div>
        <div className="title-medium">🥣 Quando assumerli:</div>
        <div className="paragraph">
          Prima, durante o subito dopo l’allenamento.
        </div>
        <div className="title-medium">💪 Benefici:</div>
        <div className="paragraph">
          Riduce il catabolismo, migliora le prestazioni e accelera il recupero.
        </div>
        <div className="title-medium">
          💯 Come riconoscere un prodotto di qualtà:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            Rapporto bilanciato tra tutti gli aminoacidi essenziali.
          </li>
          <li className="icon-list-item">
            Senza zuccheri e coloranti artificiali.
          </li>
          <li className="icon-list-item">Buona solubilità e digeribilità.</li>
        </ul>
        <div className="title-medium">
          ⚡️Titoli Prodotti Prozis consigliati:
        </div>
        <div className="paragraph">EAA – 30 porzioni</div>
      </div>
    </>
  );
}
