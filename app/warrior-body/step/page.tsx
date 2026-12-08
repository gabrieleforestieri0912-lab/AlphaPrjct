import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";
import { MenuItem } from "@/components/MenuItem";

export const metadata: Metadata = { title: "Volume Divisione Muscolare" };

export default function WarriorBodyStepPage() {
  return (
    <>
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
        <div
          style={{
            backgroundColor: "#121212",
            color: "#e0e0e0",
            fontFamily: '"Segoe UI", Arial, sans-serif',
            padding: "20px",
            lineHeight: "1.5",
          }}
        >
          <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>
            Step 2 Distribuzione dei lavori
          </h2>
          <p style={{ marginBottom: "20px" }}>
            Il primo esercizio che andremo a fare inerente ad un gruppo
            muscolare va sempre incentrato su lavori prettamente di forza che
            poi si spostano su lavori di ipertrofia arrivando agli esercizi di
            isolamento per i muscoli più piccoli evita i lavori di forza{" "}
            <span style={{ color: "#ff5252" }}>!</span>
          </p>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "center",
              marginBottom: "40px",
              border: "1px solid #333",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#1e1e1e" }}>
                <th style={{ padding: "12px", border: "1px solid #333" }}>+</th>
                <th
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    backgroundColor: "#4a1c1c",
                  }}
                >
                  1° esercizio
                </th>
                <th
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    backgroundColor: "#4d3319",
                  }}
                >
                  2° esercizio
                </th>
                <th
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    backgroundColor: "#4d4d19",
                  }}
                >
                  3° esercizio
                </th>
                <th
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    backgroundColor: "#1c3d2d",
                  }}
                >
                  4° esercizio
                </th>
                <th style={{ padding: "12px", border: "1px solid #333" }}>-</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    fontWeight: "bold",
                  }}
                >
                  Lav di forza
                </td>
                <td style={{ padding: "12px", border: "1px solid #333" }}></td>
                <td style={{ padding: "12px", border: "1px solid #333" }}></td>
                <td style={{ padding: "12px", border: "1px solid #333" }}></td>
                <td style={{ padding: "12px", border: "1px solid #333" }}></td>
                <td
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    fontWeight: "bold",
                  }}
                >
                  Lav Isolament
                </td>
              </tr>
              <tr>
                <td style={{ padding: "12px", border: "1px solid #333" }}>
                  Muscoli grandi
                </td>
                <td
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    color: "#ff8a80",
                  }}
                >
                  5 Raps
                </td>
                <td
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    color: "#ffd180",
                  }}
                >
                  8 Raps
                </td>
                <td
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    color: "#ffff8d",
                  }}
                >
                  10 Raps
                </td>
                <td
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    color: "#b9f6ca",
                  }}
                >
                  12+ Raps
                </td>
                <td style={{ padding: "12px", border: "1px solid #333" }}></td>
              </tr>
              <tr>
                <td style={{ padding: "12px", border: "1px solid #333" }}>
                  Muscoli piccoli
                </td>
                <td
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    color: "#ff8a80",
                  }}
                >
                  8 Raps
                </td>
                <td
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    color: "#ffd180",
                  }}
                >
                  10 Raps
                </td>
                <td
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    color: "#ffff8d",
                  }}
                >
                  12+ Raps
                </td>
                <td
                  style={{
                    padding: "12px",
                    border: "1px solid #333",
                    color: "#555",
                  }}
                >
                  {"/////"}
                </td>
                <td style={{ padding: "12px", border: "1px solid #333" }}></td>
              </tr>
            </tbody>
          </table>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "40px",
            }}
          >
            <div style={{ width: "65%" }}>
              <h2 style={{ fontSize: "24px", marginBottom: "15px" }}>
                Step 3 Tecnica corretta..
              </h2>
              <p style={{ marginBottom: "15px" }}>
                Ogni 1/2 settimana registra l'esecuzione degli esercizi
                principali per non far calare questo parametro
              </p>
              <p>
                Ogni mese registra l'esecuzione degli esercizi secondari per non
                far calare questo parametro
              </p>
            </div>
            <div style={{ width: "30%" }}>
              <h3 style={{ fontSize: "20px", marginBottom: "15px" }}>
                Revisione Mensile
              </h3>
              <div style={{ marginBottom: "10px" }}>
                <input
                  type="checkbox"
                  id="rev1"
                  style={{ transform: "scale(1.2)", marginRight: "10px" }}
                />{" "}
                <label
                  htmlFor="rev1"
                  style={{
                    backgroundColor: "#4a2c2c",
                    padding: "2px 8px",
                    borderRadius: "3px",
                  }}
                >
                  Revisionato
                </label>
              </div>
              <div>
                <input
                  type="checkbox"
                  id="rev2"
                  style={{ transform: "scale(1.2)", marginRight: "10px" }}
                />{" "}
                <label
                  htmlFor="rev2"
                  style={{
                    backgroundColor: "#4a2c2c",
                    padding: "2px 8px",
                    borderRadius: "3px",
                  }}
                >
                  Revisionato
                </label>
              </div>
            </div>
          </div>
          <h2 style={{ fontSize: "24px", marginBottom: "15px" }}>
            Step 4 Split e Giorni di allenamento
          </h2>
          <p style={{ marginBottom: "15px" }}>
            <strong>Giorni di recupero:</strong> Petto/Gambe/Dorso{" "}
            <span
              style={{
                backgroundColor: "#4a2c2c",
                padding: "2px 6px",
                borderRadius: "3px",
              }}
            >
              2/3g
            </span>{" "}
               Spalle/Bicipiti/Tricipiti/Polpacci{" "}
            <span
              style={{
                backgroundColor: "#4a2c2c",
                padding: "2px 6px",
                borderRadius: "3px",
              }}
            >
              1/2g
            </span>
          </p>
          <p style={{ marginBottom: "15px" }}>
            Nei giorni in cui sei più riposato per via del{" "}
            <span
              style={{
                backgroundColor: "#1b3a2a",
                color: "#b9f6ca",
                padding: "2px 6px",
              }}
            >
              "Maggiore Recupero"
            </span>{" "}
            allena i muscoli carenti
          </p>
          <p>
            Il Gruppo muscolare che alleni per primo verra allenato meglio è
            sempre saggio quindi partire da un <strong>muscolo grande</strong>{" "}
            <span style={{ color: "#ff5252" }}>!</span>
          </p>
        </div>
      </div>
    </>
  );
}
