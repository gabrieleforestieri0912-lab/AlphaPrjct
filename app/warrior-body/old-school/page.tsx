import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = {
  title: "Allenamento Scientifico o Old School?",
};

export default function WarriorBodyOldSchoolPage() {
  return (
    <>
      <SiteBanner />
      <div className="container">
        <div className="title-big">Intro:</div>
        <div className="paragraph">
          fino a poco tempo fa non esisteva un approccio realmente scientifico
          nel campo del bob si seguiva semplicemente il più grosso o il
          Mr.Olimpia Negli ultimi anni e esploso l’allenamento scientifico un
          social facendo nascere nuovi mille esercizi e modi stravaganti per
          allenarsi ma qual è la verità per V Power?
        </div>
        <div className="columns">
          <div>
            <div className="title-medium">Scienze Base 🧪</div>
            <ul className="icon-list">
              <li className="icon-list-item">
                1. Esigenza di inventarsi esercizi nuovi sugli ultimi studi
                scientifici che dettano che: allenare il muscolo solo in
                allungamento e uguale ad allenare il muscolo in full room e
                quindi bisogna cercare la tensione in massimo allungamento.
              </li>
              <li className="icon-list-item">
                2. Rigetto degli esercizi con poca tensione come per esempio hip
                trust, o le alzate laterali con manubri per via del fratto che
                in basso la tensione e nulla andando a promuovere le alzate al
                cavo basso.
              </li>
              <li className="icon-list-item">
                3. Nessuno studio scientifico dimostra che gli esercizi classici
                siano “poco efficaci” ma anzi dovremmo capire che i classici
                esercizi sono ottimi per costruire massa muscolare e gli
                esercizi al cavo o in massimo allungamento sono efficaci per gli
                esercizi di isolamento.
              </li>
              <li className="icon-list-item">
                4. Nessun esercizio miracoloso ti farà crescere nel medio e
                lungo periodo ciò che conta veramente è:
              </li>
              <span className="highlight-red">
                Rispettare i Pilastri della crescita muscolare
              </span>
            </ul>
          </div>
          <div>
            <div className="title-medium">Old School 📟</div>
            <ul className="icon-list">
              <li className="icon-list-item">
                1. Poca attenzione alla tecnica nel passato le esecuzioni non
                venivano curate e presentavano citting ad ogni serie.
              </li>
              <li className="icon-list-item">
                2. Esercizi pericolosi e poco fisiologici e naturali es militari
                dietro la testa.
              </li>
              <li className="icon-list-item">
                3. Distruzione muscolare.. in passato si pensava che per
                migliorare bisognava aumentare il volume al massimo.
              </li>
            </ul>
            <div className="paragraph">
              L’allenamento scientifico presenta i benefici tramite l’opposto di
              questi pilastri. L’allenamento old school presenta i benefici
              legati al utilizzo di una vasta gamma di esercizi senza
              estremismi. La ricerca di sovraccarico e forza. E buoni volumi di
              lavoro.
            </div>
          </div>
        </div>
        <div className="paragraph">
          Per concludere sarebbe intelligente prendere i punti forti da entrambi
          i lati e le fazioni e applicarli facendo una sintesi oggettiva su ciò
          che funziona e ciò che non funziona senza però “eliminare la tesi
          opposta”.
        </div>
      </div>
    </>
  );
}
