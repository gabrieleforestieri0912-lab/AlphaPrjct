import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";
import { MenuItem } from "@/components/MenuItem";
import "./page.css";

export const metadata: Metadata = { title: "Volume Divisione Muscolare" };

export default function WarriorBodyStepPage() {
  return (
    <div className="page-warrior-body-step">
      <SiteBanner />
      <div className="main-container">
        <div className="header-section">
          <div className="main-title">
            <MenuItem href="/warrior-body/font" icon="circleDownOutline">
              Font di partenza
            </MenuItem>
          </div>
          <h2>Step 1 Volume Divisioni serie e lavoro Giornaliero</h2>
          <p className="description">
            Valuta ogni distretto muscolare in :{" "}
            <span className="highlight-red">Carente</span>-
            <span className="highlight-yellow">Sviluppato</span>-
            <span className="highlight-green">Predominante</span>
          </p>
          <div className="volume-total-section">
            <span className="volume-title">Volume Totale:</span>{" "}
            <span className="highlight-red">Avanzato 120 serie</span>
          </div>
        </div>
        <div className="muscle-group-cards">
          <div className="muscle-column green-tint">
            <div className="highlight-green-text">15/20 Serie settimanali</div>
            <div className="muscle-card green-tint">Schiena</div>
            <div className="muscle-card green-tint">Deltoidi</div>
          </div>
          <div className="muscle-column yellow-tint">
            <div className="highlight-yellow-text">20 Serie settimanali</div>
            <div className="muscle-card yellow-tint">Bicipiti</div>
            <div className="muscle-card yellow-tint">Quadricipiti</div>
            <div className="muscle-card yellow-tint">Femorali</div>
            <div className="muscle-card yellow-tint">Tricipiti</div>
          </div>
          <div className="muscle-column red-tint">
            <div className="highlight-red-text">20/25 Serie settimanali</div>
            <div className="muscle-card red-tint">Polpacci</div>
            <div className="muscle-card red-tint">Pettorali</div>
          </div>
        </div>
        <div className="sheet">
          <h2 className="step-title">Step 2 Distribuzione dei lavori</h2>
          <p className="step-intro">
            Il primo esercizio che andremo a fare inerente ad un gruppo
            muscolare va sempre incentrato su lavori prettamente di forza che
            poi si spostano su lavori di ipertrofia arrivando agli esercizi di
            isolamento per i muscoli più piccoli evita i lavori di forza{" "}
            <span className="text-alert">!</span>
          </p>
          <table className="grid-table">
            <thead>
              <tr className="row-header">
                <th className="cell">+</th>
                <th className="cell bg-exercise-1">1° esercizio</th>
                <th className="cell bg-exercise-2">2° esercizio</th>
                <th className="cell bg-exercise-3">3° esercizio</th>
                <th className="cell bg-exercise-4">4° esercizio</th>
                <th className="cell">-</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="cell text-bold">Lav di forza</td>
                <td className="cell"></td>
                <td className="cell"></td>
                <td className="cell"></td>
                <td className="cell"></td>
                <td className="cell text-bold">Lav Isolament</td>
              </tr>
              <tr>
                <td className="cell">Muscoli grandi</td>
                <td className="cell reps-5">5 Raps</td>
                <td className="cell reps-8">8 Raps</td>
                <td className="cell reps-10">10 Raps</td>
                <td className="cell reps-12">12+ Raps</td>
                <td className="cell"></td>
              </tr>
              <tr>
                <td className="cell">Muscoli piccoli</td>
                <td className="cell reps-5">8 Raps</td>
                <td className="cell reps-8">10 Raps</td>
                <td className="cell reps-10">12+ Raps</td>
                <td className="cell text-muted">{"/////"}</td>
                <td className="cell"></td>
              </tr>
            </tbody>
          </table>
          <div className="two-columns">
            <div className="main-column">
              <h2 className="block-title">Step 3 Tecnica corretta..</h2>
              <p className="block-text">
                Ogni 1/2 settimana registra l'esecuzione degli esercizi
                principali per non far calare questo parametro
              </p>
              <p>
                Ogni mese registra l'esecuzione degli esercizi secondari per non
                far calare questo parametro
              </p>
            </div>
            <div className="side-column">
              <h3 className="side-title">Revisione Mensile</h3>
              <div className="checklist-item">
                <input type="checkbox" id="rev1" className="checklist-box" />{" "}
                <label htmlFor="rev1" className="checklist-label">
                  Revisionato
                </label>
              </div>
              <div>
                <input type="checkbox" id="rev2" className="checklist-box" />{" "}
                <label htmlFor="rev2" className="checklist-label">
                  Revisionato
                </label>
              </div>
            </div>
          </div>
          <h2 className="block-title">Step 4 Split e Giorni di allenamento</h2>
          <p className="block-text">
            <strong>Giorni di recupero:</strong> Petto/Gambe/Dorso{" "}
            <span className="tag">2/3g</span>   
            Spalle/Bicipiti/Tricipiti/Polpacci <span className="tag">1/2g</span>
          </p>
          <p className="block-text">
            Nei giorni in cui sei più riposato per via del{" "}
            <span className="tag-recovery">"Maggiore Recupero"</span> allena i
            muscoli carenti
          </p>
          <p>
            Il Gruppo muscolare che alleni per primo verra allenato meglio è
            sempre saggio quindi partire da un <strong>muscolo grande</strong>{" "}
            <span className="text-alert">!</span>
          </p>
        </div>
      </div>
    </div>
  );
}
