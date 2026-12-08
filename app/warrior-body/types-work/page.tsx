import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Tipi di Lavori" };

export default function WarriorBodyTypesWorkPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">Carico:</div>
        <div className="columns">
          <div>
            <div className="paragraph">
              sappiamo che possiamo avere guadagni muscolari con un vasto range
              di carico:
            </div>
            <ul className="icon-list">
              <li className="icon-list-item">
                <div>
                  <span className="highlight-red">
                    Alto carico = Basse ripetizioni 2-5
                  </span>{" "}
                  Sotto le 4 reps avremmo poco guadagno muscolare poiché il
                  tempo sotto tensione e minimo, solo quando parliamo di
                  controllo dei massimali e quindi della forza andremo a
                  scendere sotto questa soglia…
                </div>
              </li>
              <li className="icon-list-item">
                <div>
                  <span className="highlight-yellow">
                    Basso carico = Alte ripetizioni +15
                  </span>{" "}
                  al contrario allenarci sopra le 15 reps ci porterà ad
                  allenarci con carichi che hanno un efficacia minima se non
                  usati nel giusto modo, infatti questo rep range e ottimale nei
                  lavori dove andiamo a ricercare una connessione mente muscolo
                  dove un carico medo/alto limiterebbe questa cosa…
                </div>
              </li>
              <li className="icon-list-item">
                <div>
                  <span className="highlight-orange">
                    Medio carico = Medie ripetizioni 6-12
                  </span>{" "}
                  Lavorare nel range dalle 6/12 reps e il perfetto compromesso
                  tra carico e tempo sotto tensione quindi la maggior parte del
                  nostro lavoro va fatto in questo range…
                </div>
              </li>
            </ul>
          </div>
          <img
            src="/assets/types_work.jpg"
            className="immagine"
            alt="Tipi di Lavori"
          />
        </div>
        <div className="title-big">Lavori di Forza</div>
        <div className="paragraph">
          La forza massimale come la forza ipertrofica si allena in leggero
          Buffer arrivare a cedimento già dalle prime serie non e la cosa
          migliore per progredire nel tempo, poiche questi lavori ci provano
          molto a livello sistemico..
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            <div>
              <span className="highlight-red">Forza massimale: 3/5 Reps</span>{" "}
              Esercizi Adatti alla forza Massimale: Multi articolare a carico
              ibero es: Panca Squat stacco.
            </div>
          </li>
          <li className="icon-list-item">
            <div>
              <span className="highlight-orange">
                Forza Ipertrofica: 6/12 Reps
              </span>{" "}
              Esercizi adatti alla forza ipertrofica: Esercizi dove possiamo
              esprimere media forza es: Spinte, Lat machine, Affondi.
            </div>
          </li>
          <li className="icon-list-item">
            <div>
              <span className="highlight-yellow">
                Lavori di Isolamento: +12 Reps
              </span>{" "}
              LEsercizi di Isolamento: Esercizi complessi dove ci concentriamo
              solo sul muscolo es: Croci ai cavi, Push down; Leg extation.
            </div>
          </li>
        </ul>
        <div className="paragraph">
          In questi esercizi non ci interessano le progressioni poiché non sono
          esercizi adatti a quest’ultimi, non c’è un grande affaticamento a
          livello nervoso e cambiano diverse regole per questi esercizi. Qui
          possiamo usare il Cedimento in 2 modi:
        </div>
        <ul className="icon-list">
          <li className="icon-list-item">
            Andiamo a cedimento già nella prima serie teniamo lo stesso carico
            andando a fare le reps che riusciamo.
          </li>
          <li className="icon-list-item">
            Andiamo a cedimento già nella prima serie e nelle serie seguenti
            abbassiamo il carico e rifacciamo le stese reps della prima serie.
          </li>
        </ul>
      </div>
    </>
  );
}
