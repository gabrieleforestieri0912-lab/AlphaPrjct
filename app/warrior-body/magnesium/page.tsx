import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Magnesio" };

export default function WarriorBodyMagnesiumPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">⚙️Cos'è:</div>
        <div className="paragraph">
          Minerale essenziale coinvolto in centinaia di reazioni enzimatiche.
        </div>
        <div className="title-medium">📌 A cosa serve:</div>
        <div className="paragraph">
          Aiuta il rilassamento muscolare, riduce crampi e supporta il sistema
          nervoso.
        </div>
        <div className="title-medium">⏳Dosaggio consigliato:</div>
        <div className="paragraph">300–400 mg al giorno.</div>
        <div className="title-medium">🥣 Quando assumerlo:</div>
        <div className="paragraph">
          La sera, prima di dormire, o dopo l’allenamento.
        </div>
        <div className="title-medium">💪 Benefici:</div>
        <div className="paragraph">
          Migliora il sonno, riduce stress e favorisce il recupero muscolare.
        </div>
        <div className="title-medium">
          💯Come riconoscere un prodotto di qualità:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            Forme ad alta biodisponibilità (es. citrato, bisglicinato).
          </li>
          <li className="icon-list-item">
            Privo di ossido di magnesio se possibile (meno assorbibile).
          </li>
        </ul>
        <div className="title-medium">
          ⚡️Titoli Prodotti Prozis consigliati:
        </div>
        <div className="paragraph">
          Magnesium Professional – 60 caps e Albion
        </div>
        <div className="paragraph">Magnesium Bisglycinate – 60 caps</div>
      </div>
    </>
  );
}
