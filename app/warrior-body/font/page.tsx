import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";
import "./page.css";

export const metadata: Metadata = { title: "Font di partenza" };

export default function WarriorBodyFontPage() {
  return (
    <div className="page-warrior-body-font">
      <SiteBanner />
      <div className="container">
        <h2>
          <span className="step-title">Step 1</span> Scelta degli esercizi
          fondamentali
        </h2>
        <p>
          Partiamo dal presupposto che dobbiamo scegliere 1 esercizio principale
          (di forza) e uno secondario (di ipertrofia) sul quale andremo a fare
          delle progressioni nel tempo.
        </p>
        <table>
          <tbody>
            <tr>
              <td>Panca Piana</td>
              <td>T-Bar Row</td>
              <td>Squat</td>
              <td>Spinte in alto</td>
            </tr>
            <tr>
              <td>Chest Press</td>
              <td>Lat Machine</td>
              <td>Stacco Rumeno</td>
              <td>Alzate laterali</td>
            </tr>
            <tr>
              <td>Spinte manubri</td>
              <td>Pull Down</td>
              <td>Affondo</td>
              <td>Alzate posteriori</td>
            </tr>
            <tr>
              <td>Croci manubri</td>
              <td>Rematore</td>
              <td>Leg Ext/Carl</td>
              <td>Military Press</td>
            </tr>
          </tbody>
        </table>
        <div className="anatomy-grid">
          <div>
            <div className="anatomy-box">PETTO</div>
            <p>Push up</p>
          </div>
          <div>
            <div className="anatomy-box">DORSO</div>
            <p>
              Lat Machine
              <br />
              Rematore
            </p>
          </div>
          <div>
            <div className="anatomy-box">GAMBE</div>
            <p>
              Hip Trus
              <br />
              Squat
              <br />
              Stacchi
            </p>
          </div>
          <div>
            <div className="anatomy-box">BRACCIA</div>
            <p>
              Curl Manubri
              <br />
              Push Down
            </p>
          </div>
        </div>
        <div className="sheet">
          <h2 className="phase-title">Step 3 Distribuzione dei lavori</h2>
          <p className="step-intro">
            Il primo esercizio che andremo a fare inerente ad un gruppo
            muscolare va sempre incentrato su lavori prettamente di forza che
            poi si spostano su lavori di ipertrofia arrivando agli esercizi di
            isolamento per i muscoli più piccoli evita i lavori di forza{" "}
            <span className="text-alert">!</span>
          </p>
          <table className="grid-table">
            <thead>
              <tr>
                <th className="cell bg-neutral">+</th>
                <th className="cell bg-exercise-1">1° esercizio</th>
                <th className="cell bg-exercise-2">2° esercizio</th>
                <th className="cell bg-exercise-3">3° esercizio</th>
                <th className="cell bg-exercise-4">4° esercizio</th>
                <th className="cell bg-neutral">-</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="cell text-bold">Lav di forza</td>
                <td colSpan={4} className="cell-border"></td>
                <td className="cell text-bold">Lav Isolament</td>
              </tr>
              <tr>
                <td className="cell">Muscoli grandi</td>
                <td className="cell reps-5">5 Raps</td>
                <td className="cell reps-8">8 Raps</td>
                <td className="cell reps-10">10 Raps</td>
                <td className="cell reps-12">12+ Raps</td>
                <td className="cell-border"></td>
              </tr>
              <tr>
                <td className="cell">Muscoli piccoli</td>
                <td className="cell reps-5">8 Raps</td>
                <td className="cell reps-8">10 Raps</td>
                <td className="cell reps-10">12+ Raps</td>
                <td className="cell text-muted">{"/////"}</td>
                <td className="cell-border"></td>
              </tr>
            </tbody>
          </table>
          <h2 className="phase-title">Step 4 Split e Giorni di allenamento</h2>
          <p className="step-note">
            <strong>Giorni di recupero:</strong> Petto/Gambe/Dorso{" "}
            <span className="tag">2/3g</span>   
            Spalle/Bicipiti/Tricipiti/Polpacci <span className="tag">1/2g</span>
          </p>
          <p className="step-intro">
            Nei giorni in cui sei più riposato per via del{" "}
            <span className="tag-recovery">"Maggiore Recupero"</span> allena i
            muscoli carenti
          </p>
          <table className="week-table">
            <thead>
              <tr className="row-header">
                <th className="day-cell">Lunedi</th>
                <th className="day-cell">Martedi</th>
                <th className="day-cell">Mercoledi</th>
                <th className="day-cell">Giovedi</th>
                <th className="day-cell">Venerdi</th>
                <th className="day-cell">Sabato</th>
                <th className="day-cell">Domenica</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="cell">Quadri (R)</td>
                <td className="cell"></td>
                <td className="cell">Schiena</td>
                <td className="cell"></td>
                <td className="cell">Glutei (S)</td>
                <td className="cell">Petto</td>
                <td className="cell"></td>
              </tr>
              <tr>
                <td className="cell">Femorali (R)</td>
                <td className="cell"></td>
                <td className="cell">Spalle</td>
                <td className="cell"></td>
                <td className="cell">Femorali (S)</td>
                <td className="cell">Spalle</td>
                <td className="cell"></td>
              </tr>
              <tr>
                <td className="cell">Glutei (R)</td>
                <td className="cell"></td>
                <td className="cell">Tricipiti</td>
                <td className="cell"></td>
                <td className="cell">Quadri (S)</td>
                <td className="cell">Bicipiti</td>
                <td className="cell"></td>
              </tr>
              <tr className="text-bold">
                <td className="cell text-alert">❌ 2</td>
                <td className="cell text-alert">❌ 1/3/4</td>
                <td className="cell text-alert">❌ 1/2/6</td>
                <td className="cell text-alert">❌ 1</td>
                <td className="cell text-alert">❌ 2/3/5/7</td>
                <td className="cell text-alert">❌ 1/4/2/5/6</td>
                <td className="cell text-alert">❌ 4/1/2/3/5/6</td>
              </tr>
            </tbody>
          </table>
          <h2 className="phase-title-sm">
            Step 5 Scelta complementari e sistema di valutazione per
            l'allenamento
          </h2>
          <p className="legend-intro">
            Per bilanciare i diversi fasci muscolari bisogna scegliere
            complementari che vadano a stimolarli per questo bisogna analizzare
            dove stiamo andando a colpire con gli esercizi delle split:
          </p>
          <div className="legend">
            <div className="text-activation">
              ▼ = Attivazione bassa (muscolo coinvolto minimamente o
              stabilizzante)
            </div>
            <div className="text-activation">
              ▼▼ = Attivazione moderata (muscolo secondario che contribuisce)
            </div>
            <div className="text-activation">
              ▼▼▼ = Attivazione elevata (muscolo che riceve il massimo stimolo)
            </div>
          </div>
          <h3 className="muscle-title">Petto SPLIT 1 - 2/12/15</h3>
          <table className="compact-table text-left">
            <tbody>
              <tr className="split-header">
                <th className="cell-sm">SPLIT 1</th>
                <th className="cell-sm">Chest press</th>
                <th className="cell-sm">Spinte 30°</th>
                <th className="cell-sm">Croci dicalvi</th>
                <th className="cell-sm">Chest elettrico</th>
              </tr>
              <tr>
                <td className="cell-sm">Clavicolare</td>
                <td className="cell-sm text-activation">▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼</td>
              </tr>
              <tr>
                <td className="cell-sm">Sterno costale</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
              </tr>
              <tr>
                <td className="cell-sm">Addominale basso</td>
                <td className="cell-sm text-activation">▼</td>
                <td className="cell-sm text-activation">▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
                <td className="cell-sm text-activation">▼</td>
              </tr>
            </tbody>
          </table>
          <h3 className="muscle-title">Dorso</h3>
          <table className="compact-table">
            <tbody>
              <tr className="split-header">
                <th className="cell-sm">SPLIT 1</th>
                <th className="cell-sm">T bar triangolo</th>
                <th className="cell-sm">Lat machine</th>
                <th className="cell-sm">Reverse fly</th>
                <th className="cell-sm">Face pull</th>
              </tr>
              <tr>
                <td className="cell-sm">Romboidi</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
              </tr>
              <tr>
                <td className="cell-sm">Dorsali</td>
                <td className="cell-sm text-activation">▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
                <td className="cell-sm text-activation">▼</td>
                <td className="cell-sm text-activation">▼</td>
              </tr>
              <tr>
                <td className="cell-sm">Trapezi</td>
                <td className="cell-sm text-activation">▼ ▼</td>
                <td className="cell-sm text-activation">▼</td>
                <td className="cell-sm text-activation">▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
              </tr>
            </tbody>
          </table>
          <h3 className="muscle-title">Quadricipiti</h3>
          <table className="compact-table">
            <tbody>
              <tr className="split-header">
                <th className="cell-sm"></th>
                <th className="cell-sm">Belt Squat</th>
                <th className="cell-sm">Hack Squat</th>
                <th className="cell-sm">Leg Extension</th>
              </tr>
              <tr>
                <td className="cell-sm">Vasto laterale</td>
                <td className="cell-sm text-activation">▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
              </tr>
              <tr>
                <td className="cell-sm">Retto femorale</td>
                <td className="cell-sm text-activation">▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
              </tr>
              <tr>
                <td className="cell-sm">Vasto mediale</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
              </tr>
              <tr>
                <td className="cell-sm">Glutei</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
                <td className="cell-sm text-activation">▼ ▼ ▼</td>
                <td className="cell-sm text-activation">▼</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
