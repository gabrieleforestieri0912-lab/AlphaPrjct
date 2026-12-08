import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Mass gainer" };

export default function WarriorBodyMassGainerPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">🍚Cos'è:</div>
        <div className="title-medium">
          Un integratore ad alto contenuto calorico, ricco di carboidrati e
          proteine, progettato per aiutare ad aumentare la massa muscolare.
        </div>
        <div className="title-medium">📌A cosa serve:</div>
        <div className="paragraph">
          Ti aiuta a raggiungere il surplus calorico necessario per costruire
          massa muscolare.
        </div>
        <div className="title-medium">⏳Dosaggio consigliato:</div>
        <div className="paragraph">
          1-2 porzioni al giorno, a seconda del fabbisogno calorico.
        </div>
        <div className="title-big">🥣Quando assumerli:</div>
        <div className="paragraph">
          Dopo l'allenamento o come spuntino tra i pasti.
        </div>
        <div className="title-big">💪 Benefici:</div>
        <div className="paragraph">
          Supporta l'aumento di massa muscolare fornisce energia per allenamenti
          intensi e aiuta a soddisfare il fabbisogno calorico giornaliero.
        </div>
        <div className="title-medium">
          💯Come riconoscere un prodotto di qualità:
        </div>
        <ul className="icon-list">
          <li className="icon-lst-item">
            Rapporto equilibrato tra carboidrati e proteine.
          </li>
          <li className="icon-lst-item">Presenza di vitamine e minerali.</li>
        </ul>
        <div className="title-medium">⚡️Titolo Prodotti Prozis di qualità:</div>
        <div className="title-medium">Real Mass Gainer 🍫🍨</div>
      </div>
    </>
  );
}
