import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Durata della Scheda" };

export default function WarriorBodySchedulePage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">
          Numero di settimane con una determinata Scheda
        </div>
        <div className="title-medium">Presupposto:</div>
        <div className="columns">
          <div className="paragraph">📈Usare una scheda per un anno</div>
          <div className="paragraph">📉Cambiare troppe Schede in un anno</div>
        </div>
        <div className="paragraph">
          Nel mondo del fitness c'è molta confusione su questo punto poiché si
          vede cambiare spesso la scheda andandola a stravolgerla..
        </div>
        <div className="paragraph">
          Per migliorare non bisogna annoiarsi o per lo meno puoi annoiarti a
          patto che questo non influenzi le vostre azioni intese come seguire la
          stessa scheda.
        </div>
        <div className="columns">
          <div className="paragraph">
            Il Segreto sta nel fare sempre le cose che funzionano nel tempo
            anche se queste sono sempre le stesse.. ovviamente in queste cose
            rientra una logica e una periodizzazione se non riusciamo a stare al
            passo con la scheda che abbiamo poiche ci annoiamo non riusciremo a
            ottenere risultati nel tempo.. questo perché il corpo ha bisogno di
            tempo per adattarsi e fare progressioni e cambiando spesso scheda
            non ha il tempo di fare questo percorso..{" "}
            <span className="highlight-red">
              Quindi cambiare scheda e inutile?
            </span>{" "}
            Ovviamente no ma bisogna capire a cosa serve.. il cambio scheda
            serve a dare stimoli crescenti al nostro corpo andando a variare
            questi ultimi..
          </div>
          <div className="paragraph">
            Per migliorare dobbiamo migliorare la performance e per migliorare
            quest’ultima occorre ripetere ciò che funziona.. ma per essere
            costanti nel tempo e essenziale aggiungere la componente
            divertimento che tenga alto il nostro morale.
          </div>
        </div>
        <div className="title-big">
          Coesistenza tra Miglioramento e Divertimento:
        </div>
        <div className="paragraph">
          Fai la tua scheda inserendo i primi 2 esercizi da tenere in ogni
          scheda o su un lungo periodo andando a progredire in questi ultimi..
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            1. Panca 5 x 3 (Funziona Crea progressioni nel tempo📈)
          </li>
          <li className="icon-list-item">
            2. Spinte 8 x 3 (Funziona Crea progressioni nel tempo📈)
          </li>
          <li className="icon-list-item">
            3. Croci 10 x 3 (Mi Piace ha Senso farlo😄)
          </li>
          <li className="icon-list-item">
            4. Multy 12 x 2 (Mi Piace ha Senso farlo😄)
          </li>
        </ul>
        <div className="paragraph">
          Gli ultimi esercizi sceglili a secondo di ciò che ti piace ma sempre
          CON LOGICA❗, andandoli a cambiare nel breve periodo ( 8 settimane)
          così da dare più varietà al programma andando a trovare il compromesso
        </div>
      </div>
    </>
  );
}
