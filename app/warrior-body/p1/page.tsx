import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";
import "./page.css";

export const metadata: Metadata = { title: "Pilastro 1" };

export default function WarriorBodyP1Page() {
  return (
    <div className="page-warrior-body-p1">
      <SiteBanner />
      <div className="container">
        <div className="box">
          <h2>🏛️ Volume</h2>
          <p>
            <strong>Presupposto Volume → MPS:</strong>
            <br />
            Superato le 12 serie per gruppo muscolare a singola seduta la
            qualità tende ad abbassarsi.
          </p>
          <p>È il numero di serie sostenibile per lo stimolo desiderato.</p>
          <h3>Fattori che influenzano il numero di serie</h3>
          <ul>
            <li>
              Muscoli carenti: <span className="highlight">20/25 serie</span>
            </li>
            <li>
              Muscoli sviluppati: <span className="highlight">15/18 serie</span>
            </li>
            <li>
              Muscoli predominanti:{" "}
              <span className="highlight">12/15 serie</span>
            </li>
          </ul>
          <p>
            <strong>Oltre le 25 serie</strong> il corpo non trae beneficio
            aggiuntivo.
          </p>
          <h3>📊 Serie in linea massima</h3>
          <div className="bar-chart">
            <div className="bar red">
              <span>10</span>
            </div>
            <div className="bar yellow">
              <span>15</span>
            </div>
            <div className="bar green">
              <span>20</span>
            </div>
            <div className="bar blue">
              <span>25</span>
            </div>
          </div>
          <h3>🥧 Distribuzione Serie</h3>
          <div className="pie"></div>
          <div className="pie-labels">
            <div>🔴 14 serie</div>
            <div>🟡 14 serie</div>
            <div>🟢 14 serie</div>
            <div>🔵 14 serie</div>
            <div>🟣 20 serie</div>
          </div>
        </div>
        <div className="box">
          <h3>Volume totale di tutti i Gruppi Muscolari</h3>
          <p>Il corpo può tollerare una certa soglia totale di volume.</p>
          <p>Superata questa soglia la qualità cala.</p>
          <h3>Volume e vita extra palestra</h3>
          <div className="treemap">
            <div className="tree red">Dormi poco</div>
            <div className="tree green">Dormi molto</div>
            <div className="tree yellow">Stress alto</div>
            <div className="tree green">Stress basso</div>
          </div>
          <div className="footer">
            <p>Il volume è influenzato da:</p>
            <ul>
              <li>Recupero</li>
              <li>Articolazioni</li>
              <li>Stress mentale</li>
            </ul>
            <p className="highlight">
              Programma esempio:
              <br />
              7-8 serie per gruppo / seduta
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
