import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";
import "./page.css";

export const metadata: Metadata = { title: "Pilastro 2" };

export default function WarriorBodyP2Page() {
  return (
    <div className="page-warrior-body-p2">
      <SiteBanner />
      <div className="page">
        {/* TITOLO */}
        <div className="icon-title">
          <h1>🏛️ Progressione nel Tempo:</h1>
        </div>
        <p className="red">Migliora la tua performance:</p>
        <ol>
          <li>Usare più peso per le stesse rep che facciamo</li>
          <li>Fare più rep usando lo stesso peso</li>
        </ol>
        <p>
          Da neofiti raggiungere questi obiettivi è facile ma nel tempo si
          presenterà un muro.
          <br />
          <strong>Come lo superiamo?</strong>
        </p>
        <p>
          Con un <strong>Programma strutturato</strong> e pensato sul{" "}
          <span className="red">Breve Medio e Lungo</span> periodo che ci
          permetta di <span className="red">Migliorare la performance</span>.
        </p>
        <p>
          Scegli <strong>2 esercizi</strong> (adatti a sprigionare molta forza)
          per ogni gruppo muscolare mantenendo almeno per un periodo{" "}
          <strong>WL/6–8 Mesi</strong> dove andremo a fare progressioni.
        </p>
        {/* SEZIONE FASI */}
        <div className="section">
          {/* FASE VOLUME */}
          <div className="box phase">
            <h2>
              Fase di <span className="red">Volume</span>
            </h2>
            <div className="weeks">
              <div className="week">
                WK1
                <span>8x8</span>
              </div>
              <div className="week">
                WK2
                <span>8x4</span>
              </div>
              <div className="week white"></div>
              <div className="week">
                WK3
                <span>8x4</span>
              </div>
              <div className="week">
                WK4
                <span>8x5</span>
              </div>
            </div>
          </div>
          <div className="box phase">
            <h2>
              Fase di <span className="red">Conversione</span>
            </h2>
            <div className="weeks">
              <div className="week">
                WK5
                <span>9x8</span>
              </div>
              <div className="week">
                WK6
                <span>9x4</span>
              </div>
              <div className="week">
                WK7
                <span>10x3</span>
              </div>
              <div className="week">
                WK8
                <span>10x4</span>
              </div>
            </div>
            <div className="note red">
              dopo il Week 8 aumenta il carico
              <br />e riparti da un 8x8
            </div>
          </div>
        </div>
        <div className="bottom">
          <h2>Modulazione del Volume e dell'Intensità:</h2>
          <p>
            Inizia da una <span className="red">Fase di Volume</span> (la prima
            tra le sopra elencate) ti tuo obiettivo qui è quello di aumentare il
            volume mantenendo una tecnica pulita x4 settimane.
          </p>
          <p>
            Passa ad una <span className="red">Fase di Conversione</span> (la
            seconda tra le fasi elencate) qui andrai ad abbassare il volume sui
            singoli distretti per poi aumentare le ripetizioni.
          </p>
          <p>
            Questo porterà ad un adattamento da parte del muscolo che si
            convertirà alla fine della seconda fase in un aumento di forza. Al
            termine del Week 8 riparti dal Week 1 ma aumentando i carichi.
          </p>
          <h3>Logica:</h3>
          <ol className="logic">
            <li>
              Rendo un carico facile con un alto <strong>Volume</strong>
            </li>
            <li>
              Abbasso il volume totale ma alzo le <strong>Ripetizioni</strong>
            </li>
            <li>
              Abbasso le ripetizioni ma alzo il <strong>Carico</strong> e
              ricomincio
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
