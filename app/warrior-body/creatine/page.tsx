import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Creatina" };

export default function WarriorBodyCreatinePage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">⚡️Cos'è:</div>
        <div className="paragraph">
          La creatina è un composto naturale che aiuta a fornire energia ai
          muscoli durante esercizi ad alta intensità.
        </div>
        <div className="title-medium">📌 A cosa serve:</div>
        <div className="paragraph">
          Aumenta la forza, la potenza e la massa muscolare.
        </div>
        <div className="title-medium">⏳Dosaggio consigliato:</div>
        <div className="paragraph">3-5 g al giorno.</div>
        <div className="title-medium">🥣 Quando assumerla:</div>
        <div className="paragraph">
          Preferibilmente dopo l’allenamento, insieme a una fonte di
          carboidrati.
        </div>
        <div className="title-medium">💪 Benefici:</div>
        <div className="paragraph">
          Migliora le prestazioni in esercizi brevi e intensi, favorisce
          l’aumento della massa muscolare e accelera il recupero.
        </div>
        <div className="title-medium">
          💯 Come riconoscere un prodotto di qualtà:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">Creatina monoidrato pura.</li>
          <li className="icon-list-item">Assenza di additivi e riempitivi.</li>
        </ul>
        <div className="title-medium">
          ⚡️Titoli Prodotti Prozis consigliati:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">Creatina Monoidrato 300g</li>
          <li className="icon-list-item">Creatina MicronPure 300g</li>
        </ul>
      </div>
    </>
  );
}
