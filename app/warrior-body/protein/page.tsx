import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Proteine in polvere" };

export default function WarriorBodyProteinPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">🥩 Cosa sono:</div>
        <div className="paragraph" style={{ marginBottom: "32px" }}>
          Le proteine in polvere sono integratori derivati da fonti proteiche
          come il siero del latte, utilizzati per supportare la crescita
          muscolare e il recupero.
        </div>
        <div className="page-video">
          <iframe
            width="300"
            height="450"
            src="https://www.youtube.com/embed/XlQZgocr8jg"
            title="YouTube short"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
        <div className="title-medium">📌 A cosa servono:</div>
        <div className="paragraph">
          Favorisce la sintesi proteica, supporta la crescita muscolare e
          accelera il recupero post-allenamento.
        </div>
        <div className="title-medium">⏳Dosaggio consigliato:</div>
        <div className="paragraph">
          20-30 g per porzione, 2/3 volte al giorno, in base al fabbisogno
          proteico individuale.
        </div>
        <div className="title-medium">🥣 Quando assumerla:</div>
        <ul className="icon-list">
          <li className="icon-lst-item">Subito dopo l'allenamento.</li>
          <li className="icon-lst-item">
            Come spuntino proteico durante la giornata.
          </li>
        </ul>
        <div className="title-medium">💪 Benefici:</div>
        <div className="paragraph">
          Supporta la crescita muscolare, migliora il recupero e aiuta a
          soddisfare il fabbisogno proteico quotidiano.
        </div>
        <div className="title-medium">
          💯 Come riconoscere un prodotto di qualtà:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            Elevato contenuto proteico per porzione (almeno 75%).
          </li>
          <li className="icon-list-item">
            Presenza di aminoacidi essenziali e BCAA.
          </li>
          <li className="icon-list-item">
            Assenza di zuccheri aggiunti e additivi inutili.
          </li>
        </ul>
        <div className="title-medium">
          ⚡️Titoli Prodotti Prozis consigliati:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">100% Whey Hydro Isolate Zero 🍪</li>
          <li className="icon-list-item">100% Real Whey Isolate 🎂🍫🍪</li>
        </ul>
      </div>
    </>
  );
}
