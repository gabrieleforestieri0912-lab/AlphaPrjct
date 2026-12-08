import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Preworkout" };

export default function WarriorBodyPreworkoutPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">⚡️Cos'è:</div>
        <div className="paragraph">
          Il preworkout è un integratore che si prende prima di allenarsi per
          aiutarti ad avere più energia e concentrazione durante l’allenamento.
        </div>
        <div className="title-medium">📌 A cosa serve:</div>
        <div className="paragraph">
          Il preworkout contiene ingredienti come la caffeina che ti danno una
          spinta in più per allenarti più intensamente.
        </div>
        <div className="title-medium">⏳Dosaggio consigliato:</div>
        <div className="paragraph">3-5 g al giorno.</div>
        <div className="title-medium">💪 Benefici:</div>
        <div className="paragraph">
          Grazie agli ingredienti citati prima ti aiuta a:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            🔹sentirti meno stanco e più sveglio
          </li>
          <li className="icon-list-item">
            🔹a restare concentrato sugli esercizi
          </li>
          <li className="icon-list-item">🔹a mantenere la motivazione alta.</li>
          <li className="icon-list-item">🔹resistere di più</li>
          <li className="icon-list-item">🔹favorire il pompaggio muscolare</li>
        </ul>
        <div className="paragraph">
          Perciò con il preworkout puoi allenarti meglio senza distrazioni.
          Alcuni di questi contengono sostanze che aiutano i muscoli a lavorare
          più a lungo senza stancarsi subito e questo ti permette di fare più
          ripetizioni o serie.Altri invece aumentano il flusso di sangue ai
          muscoli, facendoli apparire più gonfi e pieni durante l’allenamento.
        </div>
        <div className="title-medium">🥣 Quando assumerlo:</div>
        <div className="paragraph">
          Il preworkout si prende circa 20-30 minuti prima di iniziare
          l’allenamento. Non è obbligatorio, ma può essere utile quando ti senti
          stanco o vuoi migliorare la performance.
        </div>
        <div className="title-medium">
          ⚡️Titoli Prodotti Prozis consigliati:
        </div>
        <div className="paragraph">POWA 3.0 Pre-Workout 🍏</div>
      </div>
    </>
  );
}
