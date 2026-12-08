import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "L'importanza dell'allenamento" };

export default function WarriorBodyImportantPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">Concetti chiave</div>
        <div className="title-medium">
          Perché l'allenamento è importante in palestra?
        </div>
        <div className="paragraph">
          Allenarsi in palestra non serve solo a diventare più muscolosi, ma ha
          tanti benefici per tutto il corpo e la mente.
        </div>
        <div className="title-medium">
          💥 1. Aiuta a costruire muscoli e forza
        </div>
        <div className="paragraph">
          L'allenamento con i pesi fa lavorare i muscoli, che diventano più
          grandi e forti. Con più forza, puoi fare le attività quotidiane più
          facilmente.
        </div>
        <div className="title-medium">🏥 2. Migliora la salute</div>
        <div className="paragraph">
          Muoversi aiuta il cuore a funzionare meglio e migliora la
          circolazione. Riduce il rischio di malattie come diabete, obesità e
          problemi cardiaci.
        </div>
        <div className="title-big">
          ⚖️ 3. Aiuta a perdere o mantenere il peso
        </div>
        <div className="paragraph">
          Allenarsi brucia calorie, quindi è utile per dimagrire o restare in
          forma. L'allenamento con i pesi aiuta a mantenere i muscoli mentre
          perdi grasso.
        </div>
        <div className="title-big">🧠 4. Migliora l'umore e la mente</div>
        <div className="paragraph">
          Fare sport libera sostanze nel cervello che ti fanno sentire più
          felice e meno stressato. Ti aiuta a dormire meglio e ad avere più
          energia durante il giorno.
        </div>
        <div className="title-medium">🪜 5. Aiuta a creare abitudini sane</div>
        <div className="paragraph">
          Allenarsi regolarmente ti insegna la disciplina e ti motiva a mangiare
          meglio e a vivere in modo più sano.
        </div>
        <div className="title-medium">✍🏻 Riassumendo</div>
        <div className="paragraph small-note">
          L'allenamento in palestra è importante perché:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            <span>Ti fa diventare più forte e muscoloso.</span>
          </li>
          <li className="icon-list-item">
            <span>Migliora la tua salute generale.</span>
          </li>
          <li className="icon-list-item">
            <span>Ti aiuta a perdere peso o mantenerlo.</span>
          </li>
          <li className="icon-list-item">
            <span>Migliora il tuo umore e la tua mente.</span>
          </li>
          <li className="icon-list-item">
            <span>Ti aiuta a creare buone abitudini.</span>
          </li>
        </ul>
      </div>
    </>
  );
}
