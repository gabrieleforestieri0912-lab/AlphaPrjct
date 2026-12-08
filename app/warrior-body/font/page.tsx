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
        <div
          style={{
            backgroundColor: "#121212",
            color: "#e0e0e0",
            fontFamily: '"Segoe UI", Arial, sans-serif',
            padding: "20px",
            lineHeight: "1.4",
          }}
        >
          <h2
            style={{ fontSize: "22px", color: "#ffffff", marginBottom: "10px" }}
          >
            Step 3 Distribuzione dei lavori
          </h2>
          <p style={{ fontSize: "14px", marginBottom: "15px" }}>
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
              marginBottom: "30px",
              border: "1px solid #333",
              fontSize: "15px",
            }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    backgroundColor: "#1a1a1a",
                  }}
                >
                  +
                </th>
                <th
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    backgroundColor: "#4a2c2c",
                  }}
                >
                  1° esercizio
                </th>
                <th
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    backgroundColor: "#5d4037",
                  }}
                >
                  2° esercizio
                </th>
                <th
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    backgroundColor: "#558b2f",
                  }}
                >
                  3° esercizio
                </th>
                <th
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    backgroundColor: "#1b5e20",
                  }}
                >
                  4° esercizio
                </th>
                <th
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    backgroundColor: "#1a1a1a",
                  }}
                >
                  -
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    fontWeight: "bold",
                  }}
                >
                  Lav di forza
                </td>
                <td colSpan={4} style={{ border: "1px solid #333" }}></td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    fontWeight: "bold",
                  }}
                >
                  Lav Isolament
                </td>
              </tr>
              <tr>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Muscoli grandi
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#ffab91",
                  }}
                >
                  5 Raps
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#ffcc80",
                  }}
                >
                  8 Raps
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#e6ee9c",
                  }}
                >
                  10 Raps
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#a5d6a7",
                  }}
                >
                  12+ Raps
                </td>
                <td style={{ border: "1px solid #333" }}></td>
              </tr>
              <tr>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Muscoli piccoli
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#ffab91",
                  }}
                >
                  8 Raps
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#ffcc80",
                  }}
                >
                  10 Raps
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#e6ee9c",
                  }}
                >
                  12+ Raps
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#555",
                  }}
                >
                  {"/////"}
                </td>
                <td style={{ border: "1px solid #333" }}></td>
              </tr>
            </tbody>
          </table>
          <h2
            style={{ fontSize: "22px", color: "#ffffff", marginBottom: "10px" }}
          >
            Step 4 Split e Giorni di allenamento
          </h2>
          <p style={{ fontSize: "14px", marginBottom: "10px" }}>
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
          <p style={{ fontSize: "14px", marginBottom: "15px" }}>
            Nei giorni in cui sei più riposato per via del{" "}
            <span
              style={{ color: "#a5d6a7", borderBottom: "1px solid #a5d6a7" }}
            >
              "Maggiore Recupero"
            </span>{" "}
            allena i muscoli carenti
          </p>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "center",
              marginBottom: "30px",
              fontSize: "14px",
              backgroundColor: "#1a1a1a",
              border: "1px solid #333",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#252525" }}>
                <th style={{ padding: "10px", border: "1px solid #333" }}>
                  Lunedi
                </th>
                <th style={{ padding: "10px", border: "1px solid #333" }}>
                  Martedi
                </th>
                <th style={{ padding: "10px", border: "1px solid #333" }}>
                  Mercoledi
                </th>
                <th style={{ padding: "10px", border: "1px solid #333" }}>
                  Giovedi
                </th>
                <th style={{ padding: "10px", border: "1px solid #333" }}>
                  Venerdi
                </th>
                <th style={{ padding: "10px", border: "1px solid #333" }}>
                  Sabato
                </th>
                <th style={{ padding: "10px", border: "1px solid #333" }}>
                  Domenica
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Quadri (R)
                </td>
                <td style={{ padding: "8px", border: "1px solid #333" }}></td>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Schiena
                </td>
                <td style={{ padding: "8px", border: "1px solid #333" }}></td>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Glutei (S)
                </td>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Petto
                </td>
                <td style={{ padding: "8px", border: "1px solid #333" }}></td>
              </tr>
              <tr>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Femorali (R)
                </td>
                <td style={{ padding: "8px", border: "1px solid #333" }}></td>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Spalle
                </td>
                <td style={{ padding: "8px", border: "1px solid #333" }}></td>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Femorali (S)
                </td>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Spalle
                </td>
                <td style={{ padding: "8px", border: "1px solid #333" }}></td>
              </tr>
              <tr>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Glutei (R)
                </td>
                <td style={{ padding: "8px", border: "1px solid #333" }}></td>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Tricipiti
                </td>
                <td style={{ padding: "8px", border: "1px solid #333" }}></td>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Quadri (S)
                </td>
                <td style={{ padding: "8px", border: "1px solid #333" }}>
                  Bicipiti
                </td>
                <td style={{ padding: "8px", border: "1px solid #333" }}></td>
              </tr>
              <tr style={{ fontWeight: "bold" }}>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#ff5252",
                  }}
                >
                  ❌ 2
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#ff5252",
                  }}
                >
                  ❌ 1/3/4
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#ff5252",
                  }}
                >
                  ❌ 1/2/6
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#ff5252",
                  }}
                >
                  ❌ 1
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#ff5252",
                  }}
                >
                  ❌ 2/3/5/7
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#ff5252",
                  }}
                >
                  ❌ 1/4/2/5/6
                </td>
                <td
                  style={{
                    padding: "8px",
                    border: "1px solid #333",
                    color: "#ff5252",
                  }}
                >
                  ❌ 4/1/2/3/5/6
                </td>
              </tr>
            </tbody>
          </table>
          <h2
            style={{ fontSize: "20px", color: "#ffffff", marginBottom: "10px" }}
          >
            Step 5 Scelta complementari e sistema di valutazione per
            l'allenamento
          </h2>
          <p style={{ fontSize: "13px", marginBottom: "10px" }}>
            Per bilanciare i diversi fasci muscolari bisogna scegliere
            complementari che vadano a stimolarli per questo bisogna analizzare
            dove stiamo andando a colpire con gli esercizi delle split:
          </p>
          <div style={{ fontSize: "13px", marginBottom: "20px" }}>
            <div style={{ color: "#ffb74d" }}>
              ▼ = Attivazione bassa (muscolo coinvolto minimamente o
              stabilizzante)
            </div>
            <div style={{ color: "#ffb74d" }}>
              ▼▼ = Attivazione moderata (muscolo secondario che contribuisce)
            </div>
            <div style={{ color: "#ffb74d" }}>
              ▼▼▼ = Attivazione elevata (muscolo che riceve il massimo stimolo)
            </div>
          </div>
          <h3
            style={{
              fontSize: "16px",
              color: "#ffffff",
              borderLeft: "4px solid #ffb74d",
              paddingLeft: "10px",
            }}
          >
            Petto SPLIT 1 - 2/12/15
          </h3>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "13px",
              marginBottom: "20px",
              textAlign: "left",
            }}
          >
            <tbody>
              <tr style={{ backgroundColor: "#1a1a1a" }}>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  SPLIT 1
                </th>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  Chest press
                </th>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  Spinte 30°
                </th>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  Croci dicalvi
                </th>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  Chest elettrico
                </th>
              </tr>
              <tr>
                <td style={{ padding: "6px", border: "1px solid #333" }}>
                  Clavicolare
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼
                </td>
              </tr>
              <tr>
                <td style={{ padding: "6px", border: "1px solid #333" }}>
                  Sterno costale
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
              </tr>
              <tr>
                <td style={{ padding: "6px", border: "1px solid #333" }}>
                  Addominale basso
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼
                </td>
              </tr>
            </tbody>
          </table>
          <h3
            style={{
              fontSize: "16px",
              color: "#ffffff",
              borderLeft: "4px solid #ffb74d",
              paddingLeft: "10px",
            }}
          >
            Dorso
          </h3>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "13px",
              marginBottom: "20px",
            }}
          >
            <tbody>
              <tr style={{ backgroundColor: "#1a1a1a" }}>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  SPLIT 1
                </th>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  T bar triangolo
                </th>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  Lat machine
                </th>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  Reverse fly
                </th>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  Face pull
                </th>
              </tr>
              <tr>
                <td style={{ padding: "6px", border: "1px solid #333" }}>
                  Romboidi
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
              </tr>
              <tr>
                <td style={{ padding: "6px", border: "1px solid #333" }}>
                  Dorsali
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼
                </td>
              </tr>
              <tr>
                <td style={{ padding: "6px", border: "1px solid #333" }}>
                  Trapezi
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
              </tr>
            </tbody>
          </table>
          <h3
            style={{
              fontSize: "16px",
              color: "#ffffff",
              borderLeft: "4px solid #ffb74d",
              paddingLeft: "10px",
            }}
          >
            Quadricipiti
          </h3>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "13px",
              marginBottom: "20px",
            }}
          >
            <tbody>
              <tr style={{ backgroundColor: "#1a1a1a" }}>
                <th style={{ padding: "6px", border: "1px solid #333" }}></th>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  Belt Squat
                </th>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  Hack Squat
                </th>
                <th style={{ padding: "6px", border: "1px solid #333" }}>
                  Leg Extension
                </th>
              </tr>
              <tr>
                <td style={{ padding: "6px", border: "1px solid #333" }}>
                  Vasto laterale
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
              </tr>
              <tr>
                <td style={{ padding: "6px", border: "1px solid #333" }}>
                  Retto femorale
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
              </tr>
              <tr>
                <td style={{ padding: "6px", border: "1px solid #333" }}>
                  Vasto mediale
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
              </tr>
              <tr>
                <td style={{ padding: "6px", border: "1px solid #333" }}>
                  Glutei
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼ ▼ ▼
                </td>
                <td
                  style={{
                    padding: "6px",
                    border: "1px solid #333",
                    color: "#ffb74d",
                  }}
                >
                  ▼
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
