import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Mentalità giusta" };

export default function WarriorBodyMentalityPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-main">Che cos'è una scheda di allenamento?</div>
        <div className="paragraph small-note">
          Non e un semplice elenco di esercizi a caso molti:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            <span>❌ Si scaricano una scheda da internet</span>
          </li>
          <li className="icon-list-item">
            <span>❌ Si fanno fare una scheda preimpostata</span>
          </li>
          <li className="icon-list-item">
            <span>❌ Copiano una scheda da internet</span>
          </li>
        </ul>
        <div className="paragraph small-note">Così facendo si nota che:</div>
        <ul className="icon-list">
          <li className="icon-list-item">
            <span>1️⃣ Non c'è una logica di fondo</span>
          </li>
          <li className="icon-list-item">
            <span>2️⃣ Non ci sono Progressioni</span>
          </li>
          <li className="icon-list-item">
            <span>3️⃣ I Parametri sono sballati</span>
          </li>
        </ul>
        <div className="section">
          <div className="title-big">Falso mito:</div>
          <div className="paragraph">
            Se sento i muscoli e sento fatica mi sto allenando bene 😄,
            all'inizio della nostra carriera in palestra e normale sentire
            queste sensazioni con qualsiasi programma poiché:{" "}
            <span className="highlight">
              sui neofiti qualsiasi programma funziona..
            </span>{" "}
            dopo i primi mesi pero si va in stallo.
          </div>
        </div>
        <div className="section">
          <div className="title-big">
            Costruiresti mai una casa senza un progetto?
          </div>
          <div className="paragraph">La logica della scheda é la medesima:</div>
          <ul className="icon-list">
            <li className="icon-list-item">
              <span>1️⃣ Visualizza il tuo obbiettivo</span>
            </li>
            <li className="icon-list-item">
              <span>
                2️⃣ A ritroso pianifica tutte le tappe per arrivare ad esso
              </span>
            </li>
            <li className="icon-list-item">
              <span>
                3️⃣ Una scenda è una parte di progetto verso i nostri obbiettivi
              </span>
            </li>
          </ul>
        </div>
        <div className="section">
          <div className="title-medium">Step strutturali scheda:</div>
          <div className="paragraph warning">
            ❗Non è una classifica, tutti questi pilastri hanno uguale
            importanza❗
          </div>
          <ul className="icon-list">
            <li className="icon-list-item">
              <span>🏦 1: Volume</span>
            </li>
            <li className="icon-list-item">
              <span>🏦 2: Progressioni nel tempo</span>
            </li>
            <li className="icon-list-item">
              <span>🏦 3: Intensità percepita</span>
            </li>
            <li className="icon-list-item">
              <span>🏦 4: Tecnica corretta</span>
            </li>
            <li className="icon-list-item">
              <span>🏦 5: Frequenza di allenamento</span>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
