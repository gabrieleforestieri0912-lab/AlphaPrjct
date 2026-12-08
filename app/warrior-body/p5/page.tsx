import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";
import "./page.css";

export const metadata: Metadata = { title: "Pilastro 5" };

export default function WarriorBodyP5Page() {
  return (
    <div className="page-warrior-body-p5">
      <SiteBanner />
      <main className="main-container">
        <h1>🏛️ Frequenza di allenamento:</h1>
        <p>
          <strong>Presupposto:</strong> Più è alto il volume e maggiore
          frequenza dobbiamo avere.
        </p>
        <p>
          <strong>Quanto volte allenare un muscolo a settimana?</strong>
        </p>
        <p>
          Ormai sappiamo che la{" "}
          <span className="highlight-blue">Multi frequenza</span> è quasi sempre
          la scelta migliore, per vari fattori: primo tra tutti il fatto che un
          muscolo dopo circa 48h è recuperato. In alcuni casi, come periodi di
          specializzazione, possiamo allenare un muscolo anche più di 2 volte a
          settimana, a patto che riusciamo a recuperare. Inoltre, non deve
          essere protratto nel tempo poiché devi recuperare:
        </p>
        <ul className="recupero-list">
          <li>Recupero Muscolare 💪</li>
          <li>Recupero Articolare 🦴</li>
          <li>Recupero Tendineo 💉</li>
        </ul>
        <div className="section-container">
          <div className="column">
            <h2 className="highlight-blue">✌️ Multi frequenza:</h2>
            <p>
              Per multi frequenza si intende allenare un gruppo muscolare senza
              far passare più di 6g tra un allenamento e l'altro (Allenare un
              gruppo muscolare 2 o + volte a settimana).
            </p>
            <h3 className="highlight-red">Principiante Assoluto:</h3>
            <p>📉 0 Exp 📉 0 Forza</p>
            <p>
              Il primo obiettivo è imparare i corretti schemi motori che non hai
              mai fatto. Per rendere questa cosa più veloce e fondamentale,
              ripetere più spesso questi movimenti andando a migliorare:{" "}
              <strong>Tecnica e Forza</strong> nel modo più veloce possibile.
            </p>
            <h3 className="highlight-red">Principiante:</h3>
            <p>📉 Poca Exp 📉 Poca Forza</p>
            <p>
              Valgono le stesse cose dette sopra. Oltre a questo, la maggiore
              ripetizione serve per aiutare questi soggetti a:
            </p>
            <ol>
              <li>Attivare e reclutare i propri muscoli.</li>
              <li>Non riescono ad arrivare a cedimento.</li>
            </ol>
            <p>
              Essendo stimoli abbastanza superflui per crescere muscolarmente,
              fare più volume colma questa cosa.
            </p>
            <h3 className="highlight-red">Esperti:</h3>
            <p>📈 Alta Exp 📈 Alta Forza</p>
            <p>
              Sappiamo che chi è esperto fa un alto volume e suddividere questo
              volume è essenziale per non far calare la qualità di quest'ultimo,
              rischiando di trasformare questo volume in volume a vuoto.
            </p>
          </div>
          <div className="column">
            <h2 className="highlight-orange">☝️ Mono frequenza:</h2>
            <p>
              Si intende allenare un muscolo dopo 6g di riposo e quindi
              (Allenare un gruppo muscolare una volta a settimana).
            </p>
            <p>
              <span className="highlight-red">Muscoli Molto Sviluppati:</span>{" "}
              se ti ritrovi con muscoli molto sviluppati e non ti interessa
              l'ulteriore crescita di quest'ultimi, la mono-frequenza è la
              scelta migliore così da mantenerlo spostando il volume su gruppi
              muscolari che ne hanno più bisogno (
              <span className="highlight-orange">Carenti</span>
              ). Se dovessi avere tutti i muscoli allo stesso punto non avrebbe
              senso fare la Multi frequenza.
            </p>
          </div>
        </div>
        <hr />
        <h2>Come si gestisce la Multi-Frequenza:</h2>
        <p>Dividi i giorni in 1/2 per i distretti muscolari:</p>
        <ul>
          <li>
            <strong>Giorno 1):</strong> Lavori a carichi Alti/Medi ➡️ Distretto
            X a inizio seduta
          </li>
          <li>
            <strong>Giorno 2):</strong> Lavori a carichi Medi/Bassi ➡️ Distretto
            X a metà/fine seduta
          </li>
        </ul>
        <h2>Come dividere le serie per un distretto muscolo su 2 sedute:</h2>
        <p>Divido il lavoro tra:</p>
        <div className="footer-grid">
          <div>
            <p>
              <strong>Pesante - Medi</strong>
            </p>
            <p>Muscolo allenato per primo</p>
            <p>Muscoli carenti</p>
          </div>
          <div>
            <p>
              <strong>Medi - Leggeri</strong>
            </p>
            <p>Muscolo allenato per secondo/ultimo</p>
            <p>Muscoli predominanti-sviluppati</p>
          </div>
        </div>
      </main>
    </div>
  );
}
