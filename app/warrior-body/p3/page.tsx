import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";
import "./page.css";

export const metadata: Metadata = { title: "Pilastro 3" };

export default function WarriorBodyP3Page() {
  return (
    <div className="page-warrior-body-p3">
      <SiteBanner />
      <div className="container">
        {/* TESTO PRINCIPALE */}
        <div>
          <h1>Intensità Percepita</h1>
          <p>
            Un altro pilastro della crescita muscolare è esprimere un alto{" "}
            <strong>“Effort”</strong>.
          </p>
          <p>
            L'effort o intensità sono la risposta alla domanda:{" "}
            <em>quanto ci avviciniamo al cedimento?</em>
          </p>
          <p>È importante lavorare su tutti i range di carico.</p>
          <p className="highlight">Andiamo a cedimento = Alto Effort</p>
          <p className="highlight">Vicino al cedimento = Medio Effort</p>
          <p className="highlight">
            Siamo lontani dal cedimento = Basso Effort
          </p>
          <p>
            Dobbiamo lavorare in tutte le serie al ridosso del cedimento, ma
            dobbiamo riuscire a recuperare tra una seduta e l'altra e tra una
            settimana e l'altra.
          </p>
          <h2>Quanti esercizi?</h2>
          <ul>
            <li>Circa 5 esercizi per i gruppi principali</li>
            <li>Circa 3 esercizi per i gruppi secondari</li>
          </ul>
          <h2>Esempio pratico su 8x3</h2>
          <p>Parti con un carico da 10 Raps ❤️</p>
          <ol>
            <li>Fai le tue prime 8 raps bene (BF2)</li>
            <li>Aumenta la fatica fino a 8 raps (BF1)</li>
            <li>Arrivi a 8 raps a cedimento (BF0)</li>
          </ol>
          <h2>L'Ordine di Lavoro</h2>
          <p>
            L'ordine più proficuo per la crescita dei tuoi muscoli è partire da
            un esercizio <strong>fondamentale</strong> dove andremo a fare delle
            progressioni.
          </p>
          <p>
            In seguito passiamo a due/tre esercizi <strong>principali</strong>{" "}
            dove sfrutteremo il tempo nel range ipertrofico e ci spingeremo
            vicino al cedimento nelle ultime serie.
          </p>
          <p>
            Infine passiamo ad esercizi di <strong>isolamento</strong> dove
            andiamo a spremere completamente le ultime energie del distretto
            muscolare.
          </p>
          <div className="footer">
            Ogni 4 mesi andremo a fare dei test sulla forza dei massimali.
          </div>
        </div>
        <div>
          <div className="chart-box">
            <img src="/assets/graphic.png" alt="Grafico intensità esercizi" />
            <p className="note">
              65% tra lavori nel range ipertrofico
              <br />
              35% tra lavori di forza e isolamento
            </p>
          </div>
          <div className="chart-box" style={{ marginTop: "30px" }}>
            <h3>Esempio su 15 Serie</h3>
            <p>1° Esercizio: 4x5 (Forza) 25%</p>
            <p>2° Esercizio: 4x8 (Ipertrofia) 25%</p>
            <p>3° Esercizio: 3x10 (Ipertrofia) 20%</p>
            <p>4° Esercizio: 3x12 (Ipertrofia) 20%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
