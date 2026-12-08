import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Da Grasso a Definito" };

export default function WarriorBodyFromFatToTonedPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">Concetti chiave</div>
        <div className="paragraph">
          Non hai le ossa grosse, non hai controllo sul tuo appetito e sulla tua
          mentalità
        </div>
        <div className="page-video">
          <iframe
            width="800"
            height="450"
            src="https://www.youtube.com/embed/Tp6jVaqMN9Q"
            title="YouTube video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
        <div className="title-medium">
          Come diventare definito partendo da grasso in palestra?
        </div>
        <div className="paragraph">
          Se vuoi perdere grasso e avere muscoli più visibili, devi seguire
          alcune regole importanti.
        </div>
        <div className="title-medium">🚴🏻‍♀️ 1. Allenamento giusto</div>
        <div className="paragraph">
          Fai sia esercizi con i pesi che cardio (come corsa, bici, salto con la
          corda ecc..). L'allenamento con i pesi aiuta a mantenere i muscoli
          mentre perdi grasso, il cardio invece aiuta a bruciare calorie e
          grassi in eccesso. Allenati almeno 3-5 volte a settimana, alternando
          pesi e cardio.
        </div>
        <div className="title-medium">🍖 2. Alimentazione adatta</div>
        <div className="paragraph">
          Devi mangiare meno calorie di quelle che consumi, cioè stare in
          “deficit calorico”. Mangia abbastanza proteine per mantenere i muscoli
          (carne, pesce, uova, legumi), limita i carboidrati e i grassi,
          scegliendo cibi sani e leggeri ed evita cibi troppo grassi o
          zuccherati. Fai pasti piccoli e frequenti per non avere troppa fame.
        </div>
        <div className="title-medium">😴 3. Riposo e recupero</div>
        <div className="paragraph">
          Dormi almeno 7 ore per aiutare il corpo a recuperare e bruciare
          grassi.
        </div>
        <div className="title-medium">🏆 4. Pazienza e costanza</div>
        <div className="paragraph">
          Perdere grasso e definire i muscoli richiede tempo, segui
          l'allenamento e la dieta con costanza. Controlla i progressi con foto
          o misure per vedere i cambiamenti.
        </div>
        <div className="title-medium">✍🏻 Riassumendo</div>
        <div className="paragraph">Per passare da grasso a definito devi:</div>
        <ul className="icon-list">
          <li className="icon-lst-item">Allenarti con pesi e cardio.</li>
          <li className="icon-lst-item">
            Mangiare meno calorie e scegliere cibi sani.
          </li>
          <li className="icon-lst-item">Riposare bene.</li>
          <li className="icon-lst-item">Essere costante e paziente.</li>
        </ul>
      </div>
    </>
  );
}
