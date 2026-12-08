import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";
import "./page.css";

export const metadata: Metadata = { title: "Pilastro 4" };

export default function WarriorBodyP4Page() {
  return (
    <div className="page-warrior-body-p4">
      <SiteBanner />
      <div className="page">
        <h1>🏛️ Tecnica Corretta:</h1>
        <div className="box">
          <p>
            <strong>Per tecnica corretta si intendono 2 valori:</strong>
          </p>
          <ol>
            <li>
              <strong>Conoscenza e applicazione</strong> della{" "}
              <span className="green">biomeccanica di base</span>
            </li>
            <li>
              <strong>Controllo del movimento</strong> sotto carico
            </li>
          </ol>
          <p>
            Prima di fare un esercizio quindi è importante saperlo svolgere per{" "}
            <span className="green">non farci male</span> e per{" "}
            <span className="green">far crescere il muscolo</span>.
          </p>
          <p>
            Una volta imparato questo dobbiamo rimanere{" "}
            <strong>puliti anche sotto carico</strong> e vicino al{" "}
            <span className="red">cedimento</span>, andando a fare le ultime
            ripetizioni molto simili alle prime.
          </p>
          <div className="note">
            È importante però <strong>non essere schiavi della tecnica</strong>
            :
            <br />
            diventando troppo precisi rischiamo di allenarci con il “
            <strong>freno a mano tirato</strong>
            ”.
            <br />
            <br />
            ✔️ Leggere sbavature nelle ultime rep sono{" "}
            <span className="green">più che accettabili</span>.
          </div>
        </div>
      </div>
    </div>
  );
}
