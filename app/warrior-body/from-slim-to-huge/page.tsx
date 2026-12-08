import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Da MAgro a Grosso" };

export default function WarriorBodyFromSlimToHugePage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">Concetti chiave</div>
        <div className="paragraph">
          La scusa del metabolismo veloce viene smentita solo se segui tutti
          questi punti
        </div>
        <div className="page-video">
          <iframe
            width="800"
            height="450"
            src="https://www.youtube.com/embed/eFZsTTjPAHw"
            title="YouTube video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
        <div className="title-medium">
          Come diventare grosso partendo da magro in palestra?
        </div>
        <div className="paragraph">
          Se sei magro e vuoi aumentare la massa muscolare, devi seguire alcune
          regole importanti.
        </div>
        <div className="title-medium">🚴🏻‍♀️ 1. Allenamento giusto</div>
        <div className="paragraph">
          Devi fare esercizi con i pesi (come squat, panca piana, stacchi e
          trazioni). Concentrati su esercizi multi articolari, cioè quelli che
          coinvolgono più muscoli insieme; allenati con carichi pesanti ma
          sempre con una buona tecnica. Fai circa 3-5 allenamenti a settimana,
          dando tempo ai muscoli di recuperare.
        </div>
        <div className="title-medium">🍳 2. Alimentazione adatta</div>
        <div className="paragraph">
          Per crescere devi mangiare più calorie di quelle che consumi, cioè
          stare in un “surplus calorico”. Mangia molti proteine (carne, uova,
          pesce, legumi) per costruire muscoli, assumi anche carboidrati (pane,
          pasta, riso) per avere energia durante gli allenamenti, non
          dimenticare i grassi buoni (olio, noci, avocado) che aiutano il corpo
          a funzionare bene. Mangia spesso, almeno 4-5 volte al giorno, per dare
          al corpo il nutrimento necessario.
        </div>
        <div className="title-medium">😴 3. Riposo e recupero</div>
        <div className="paragraph">
          I muscoli crescono quando riposi, non mentre ti alleni. Dormi almeno 7
          ore a notte.
        </div>
        <div className="title-medium">🥇 4. Pazienza e costanza</div>
        <div className="paragraph">
          Aumentare muscoli richiede tempo, non succede in una settimana. Segui
          la dieta e l'allenamento con costanza, monitora i tuoi progressi
          magari con foto o misure, per vedere il cambiamento.
        </div>
        <div className="title-medium">✍🏻 Riassumendo</div>
        <div className="paragraph">Per passare da magro a grosso devi:</div>
        <ul className="icon-list">
          <li className="icon-lst-item">
            Allenarti con i pesi in modo corretto.
          </li>
          <li className="icon-lst-item">
            Mangiare abbastanza, soprattutto proteine e carboidrati.
          </li>
          <li className="icon-lst-item">Riposare bene.</li>
          <li className="icon-lst-item">Essere costante e paziente.</li>
        </ul>
      </div>
    </>
  );
}
