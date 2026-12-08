import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Da Skinny Fat a Warriors" };

export default function WarriorBodyFromSkinnyToWarriosPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">Concetti chiave</div>
        <div className="paragraph">
          Se ti trovi in questa situazione, non vuol dire che non potrai mai
          costruire un fisico assurdo.
        </div>
        <div className="page-video">
          <iframe
            width="800"
            height="450"
            src="https://www.youtube.com/embed/-baOH82eqDQ"
            title="YouTube video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
        <div className="title-medium">
          Come passare da skinny fat a muscoloso in palestra?
        </div>
        <div className="paragraph">
          Se sei “skinny fat”, cioè magro ma con un po' di grasso e poca
          muscolatura, devi seguire alcune regole importanti per migliorare il
          corpo.
        </div>
        <div className="title-medium">🏋️‍♂️ 1. Allenamento giusto</div>
        <div className="paragraph">
          Fai esercizi con i pesi, soprattutto quelli che coinvolgono tanti
          muscoli insieme (come squat, panca e stacchi). Allenati con carichi
          moderati o pesanti per stimolare la crescita muscolare. Cerca di
          allenarti 3-5 volte a settimana, lasciando tempo per recuperare.
        </div>
        <div className="title-medium">🦐 2. Alimentazione equilibrata</div>
        <div className="paragraph">
          Mangia abbastanza calorie per costruire muscoli, ma senza esagerare
          per evitare di aumentare troppo il grasso. Assumi molte proteine
          (carne, uova, legumi) per aiutare i muscoli a crescere, mangia
          carboidrati e grassi sani per avere energia e far funzionare bene il
          corpo ed evita cibi troppo grassi e zuccherati.
        </div>
        <div className="title-medium">
          ⚖️ 3. Controlla il peso e la composizione corporea
        </div>
        <div className="paragraph">
          Fai attenzione a non aumentare troppo il grasso mentre costruisci
          muscoli. Puoi alternare fasi di “surplus calorico” (per costruire) e
          “deficit calorico” (per perdere grasso) se necessario.
        </div>
        <div className="title-medium">😴 3. Riposo e pazienza</div>
        <div className="paragraph">
          I muscoli crescono mentre riposi, quindi dormi bene e dai tempo al
          corpo. Essere costante e paziente è fondamentale, i cambiamenti
          arrivano nel tempo.
        </div>
        <div className="title-medium">✍🏻 Riassumendo</div>
        <div className="paragraph">
          Per passare da skinny fat a muscoloso devi:
        </div>
        <ul className="icon-list">
          <li className="icon-lst-item">
            Allenarti con i pesi in modo corretto.
          </li>
          <li className="icon-lst-item">
            Mangiare abbastanza e bene, con tanti nutrienti.
          </li>
          <li className="icon-lst-item">Controllare l'aumento di grasso.</li>
          <li className="icon-lst-item">Riposare e avere pazienza.</li>
        </ul>
        <div className="paragraph">
          Questa cosa servirà per fare ricomposizione corporea, infatti,
          dovresti tenerti per un mese/mese e mezzo sul tuo fabbisogno
          energetico normo calorico. Dopo questo periodo di tempo osserva se la
          tua massa grassa è troppo eccessiva, se così fosse inizia una fase di
          definizione per poi passare a una fase di massa; al contrario se ti
          vedi più magro che grasso inizia una fase di massa per poi passare una
          fase di definizione.
        </div>
      </div>
    </>
  );
}
