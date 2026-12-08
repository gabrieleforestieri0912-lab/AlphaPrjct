import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "I miti più grandi da sfatare" };

export default function WarriorBodyMythsPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">Concetti chiave</div>
        <div className="title-medium">
          Tutti i suggerimenti che troverai qua sotto sono ABC Per quanto
          riguarda i miti da spatare in palestra
        </div>
        <div className="title-medium">
          ⏳ 1. “Passare tanto tempo in palestra migliori risultati”
        </div>
        <div className="paragraph">
          Non è vero! La qualità dell'allenamento e il recupero sono più
          importanti del tempo passato in palestra.
        </div>
        <div className="title-medium">
          🔧 2. “Allenarsi solo con le macchine fa più muscoli”
        </div>
        <div className="paragraph">
          Gli esercizi con i pesi liberi (come bilanciere e manubri) sono spesso
          più efficaci per allenare tutti i muscoli stabilizzatori perché
          coinvolgono più muscoli
        </div>
        <div className="title-medium">
          😴 3. “Devi allenarti tutti i giorni senza pause”
        </div>
        <div className="paragraph">
          Il riposo è fondamentale per far crescere i muscoli, io infatti
          alterno 5 giorni di pesi per la crescita muscolare e 2 di cardio e
          addome
        </div>
        <div className="title-big">🐟 4. “Le proteine fanno male ai reni”</div>
        <div className="paragraph">
          In persone sane, mangiare proteine nelle giuste quantità non fa male
          ai reni.
        </div>
        <div className="title-medium">
          💪🏻 5. “Gli addominali si fanno solo con gli esercizi per la pancia”
        </div>
        <div className="paragraph">
          Per vedere gli addominali serve soprattutto perdere grasso, quindi
          alimentazione e allenamento completo con sovraccarico sono
          fondamentali.
        </div>
        <div className="title-medium">🥵 6. “Più sudi più dimagrisci”</div>
        <div className="paragraph">
          Sudare molto significa solo che il corpo si sta raffreddando, non
          indica quante calorie hai bruciato.
        </div>
        <div className="title-medium">
          ⚖️ 7. “Perdere grasso solo in una zona (dimagrimento localizzato) è
          possibile”
        </div>
        <div className="paragraph">
          Non si può scegliere dove perdere grasso, si dimagrisce in tutto il
          corpo.
        </div>
        <div className="title-medium">
          🤕 8. “Se non senti dolore, l'allenamento non funziona”
        </div>
        <div className="paragraph">
          Il dolore forte può essere un segnale di infortunio. La fatica
          muscolare è normale, il dolore no a meno che non siano DOMs o dolori
          muscolari e non articolari
        </div>
        <div className="title-medium">
          💊 9. “Gli integratori fanno miracoli”
        </div>
        <div className="paragraph">
          Gli integratori aiutano solo se la base è una buona dieta e
          allenamento.
        </div>
        <div className="title-medium">
          🙎🏻‍♀️ 10. “Le donne diventeranno troppo muscolose se usano i pesi”
        </div>
        <div className="paragraph">
          Le donne hanno ormoni diversi e difficilmente diventano “troppo
          muscolose” con l'allenamento normale.
        </div>
        <div className="title-medium">
          👤 11. “il Carico va privilegiato alla tecnica”
        </div>
        <div className="paragraph">
          Ricorda che quanto alzi è valido solo se è fatto bene, non mettere mai
          il peso davanti alla tecnica
        </div>
      </div>
    </>
  );
}
