import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Citrullina" };

export default function WarriorBodyCitrullinePage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">🍉Cos'è:</div>
        <div className="paragraph">
          Un aminoacido che aumenta la produzione di ossido nitrico, migliorando
          il flusso sanguigno e il pompaggio muscolare.
        </div>
        <div className="title-medium">📌 A cosa serve:</div>
        <div className="paragraph">
          Ti fa sentire più gonfio e duro durante l'allenamento perché porta più
          sangue nei muscoli.
        </div>
        <div className="title-medium">⏳Dosaggio consigliato:</div>
        <div className="paragraph">6-8g di Citrullina Malato al giorno.</div>
        <div className="title-medium">🥣 Quando assumerlo:</div>
        <div className="paragraph">30-60 minuti prima dell’allenamento.</div>
        <div className="title-medium">💪 Benefici:</div>
        <div className="paragraph">
          Pump muscolare potente durante l'allenamento, migliora la resistenza e
          ritarda l'affaticamento, aumenta il focus e l'intensità della
          sessione, accelera il recupero muscolare post workout e ha un ottimo
          effetto "volumizzante" muscolare.
        </div>
        <div className="title-medium">
          💯 Come riconoscere un prodotto di qualtà:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            Forma Malato 2:1 (la più efficace).
          </li>
          <li className="icon-list-item">
            Polvere pura, senza zuccheri o aromi inutili
          </li>
          <li className="icon-list-item">Buona solubilità e digeribilità.</li>
        </ul>
        <div className="title-medium">
          ⚡️Titoli Prodotti Prozis consigliati:
        </div>
        <div className="paragraph">Citrullina malato 🍏</div>
      </div>
    </>
  );
}
