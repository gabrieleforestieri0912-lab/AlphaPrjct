import type { Metadata } from "next";
import { AdaptiveBanner } from "@/components/banners";

export const metadata: Metadata = { title: "ALPHA PRJCT 30" };

export default function ItemAlphaPrjct30Page() {
  return (
    <>
      <AdaptiveBanner />
      <section className="container-content">
        <div className="page">
          <p>
            Qui troverai la sfida ufficiale di ALPHA PRJCT 30, essa ha lo scopo
            di far si che tu vada ad instaurare le abitudini vincenti, per
            maggiori info clicca sul Link 👇🏻
          </p>
          <div className="page-video">
            <iframe
              width="800"
              height="450"
              src="https://www.youtube.com/embed/HvtKHgfQYL4"
              title="YouTube video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
          <div className="section-title">Introduzione:</div>
          <div className="intro-text">
            <p>
              Benvenuto nella sfida di{" "}
              <span className="bold-red">ALPHA PRJCT30</span> L'obiettivo di
              questa sfida è portarti a livello più elevato di disciplina,
              chiarezza e consapevolezza.
            </p>
            <p>
              Non sarà facile, dovrai metterti in gioco con sacrificio costanza
              e impegno quotidiano.
            </p>
            <p>
              Ma se la porterai a termine, diventerai la tua miglior versione.
            </p>
          </div>
          <div className="divider"></div>
          <div className="rules-header">
            <div className="rules-emoji">⚔️</div>
            <div className="rules-title">Regole della Sfida</div>
          </div>
          <div className="rules-intro">Per i prossimi 30 giorni, dovrai:</div>
          <ol className="rules-list">
            <li>
              <strong>Sveglia prima delle 5:00 AM</strong> ogni giorno{" "}
              <span className="lost-time">(5:01 hai perso)</span>
            </li>
            <li>
              Calcola e rispetta i tuoi macro nutrienti{" "}
              <span className="small-gray">(Info in WARRIOR BODY)</span>
            </li>
            <li>
              Fare crescita personale con Vincenzo (guardare un video YouTube un
              modulo o una video chiamata se hai il pacchetto{" "}
              <strong>DELUXE</strong> di Alpha Prjct).
            </li>
            <li>
              <strong>Allenati</strong> tutti i giorni 2 volte al giorno{" "}
              <span className="small-gray">
                (x1 Con i pesi o a corpo libero) (x1 Attività di cardio come
                corsa, bici, camminata veloce, ecc..)
              </span>
            </li>
            <li>
              Niente vizi: no alcol, no fumo, no cibo spazzatura, no
              procrastinazione, no p*rno, no distrazioni, tutto ciò di cui ti
              penti è un vizio.
            </li>
            <li>
              Documentare tutto: con foto, screen e video le tue abitudini{" "}
              <span className="small-gray">(andrà poi caricato su DRIVE)</span>
            </li>
          </ol>
          {/* COSA DEVI INVIARE */}
          <div className="section-block">
            <div className="section-header">
              <div className="section-header-emoji">📁</div>
              <div className="section-header-title">
                Cosa devi inviare per Completare la Sfida
              </div>
            </div>
            <div className="section-text">
              Al termine dei 30 giorni, riceverai i dei premi, per sbloccarli
              dovrai inviarmi:
            </div>
            <ol className="simple-list">
              <li>Cartella drive con tutte le prove</li>
              <li>
                Documento scritto <strong>“il Mio Ideale”</strong> descrizione
                dettagliata delle caratteristiche della tua migliore versione
              </li>
              <li>
                <strong>Testimonianza in video:</strong> Racconta come APHA PRCT
                ti ha cambiato la vita, quali trasformazioni hai notato cosa hai
                imparato e come ti senti
              </li>
            </ol>
          </div>
          <div className="divider"></div>
          {/* OBBIETTIVO DELLA SFIDA */}
          <div className="section-block">
            <div className="section-header">
              <div className="section-header-emoji">🎯</div>
              <div className="section-header-title">Obbiettivo della Sfida</div>
            </div>
            <div className="section-text">
              <p>
                Il tuo obiettivo è non saltare neanche una regola se salti anche
                solo un giorno una regola devi ricominciare da capo questo è ciò
                che ti permetterà di costruire una disciplina incrollabile.
              </p>
              <p className="italic">
                (questa cosa è fatta con un senso voglio farti assaggiare un po’
                della pressione che devi saper gestire, se vuoi creare la tua
                miglior versione in grado di materializzare qualsiasi cosa)
              </p>
            </div>
          </div>
          <div className="divider"></div>
          {/* PREMI */}
          <div className="section-block">
            <div className="section-header">
              <div className="section-header-emoji">🏆</div>
              <div className="section-header-title">
                Premi che Sbloccherai Solo se Completi la sfida
              </div>
            </div>
            <div className="section-text">
              Una volta completata con successo la sfida e consegnate le prove
              finali, riceverai:
            </div>
            <ul className="bullet-list">
              <li>
                <span className="bold-red">Blueprint 1:</span> “Come trovare o
                recuperare il budget per investire (Partendo da zero)”
              </li>
              <li>
                <span className="bold-red">Blueprint 2:</span> “Come trovare la
                tua passione”
              </li>
              <li>
                <span className="bold-red">Blueprint 3:</span> “Come monetizzare
                la tua passione”
              </li>
              <li>
                Voucher da 100€ per effettuare un upgrade ad un servizio
                avanzato di ALPHA PRJCT
              </li>
              <li>
                Template aggiuntivo: non negoziabili{" "}
                <span className="highlight-red">ALPHA PRJCT30</span> disponibile
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
