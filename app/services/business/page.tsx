import type { Metadata } from "next";
import Link from "next/link";
import { VideoBanner } from "@/components/banners";

export const metadata: Metadata = { title: "ALPHA PRJCT BUSINESS ROOM" };

export default function ServicesBusinessPage() {
  return (
    <>
      <VideoBanner />
      <div className="page-service">
        <div className="main-title">ALPHA PRJCT BUSINESS ROOM</div>
        <main className="container-service">
          <main className="service">
            <div>
              <p>
                DIVENTA UNA BESTIA E SCAPPA DAL SISTEMA CON LA TUA ATTIVITÀ 🏆
                <br />
                BLUE PRINT PER RECUPERARE IL TUO INVESTIMENTO ENTRO 90 Giorni💰
                <br />
                ✅ 2 Videochiamate di gruppo dal vivo ogni settimana con
                Vincenzo
                <br />
                ✅ Community esclusiva con tutti i WARRIORS di Business Room (su
                WHATSAPP)
                <br />
                ✅ Scopri come attrarre clienti, creare il tuo Personal Brand e
                monetizzarlo
                <br />
                ✅ Scopri come attrarre clienti e guadagnare oltre 2.000 euro al
                mese con il tuo PB
                <br />
                ✅ Migliora autostima, fiducia in te stesso, disciplina per
                avviare la tua attività
                <br />
                ✅ Elimina paure, vizi, cattive abitudini, procrastinazione che
                ti stanno bloccando
                <br />
                ✅ Elimina la sindrome dell'impostore
                <br />
                ✅ Elimina la procrastinazione
                <br />
                ✅ Migliora la tua disciplina
                <br />
                ✅ Ti guido ad uscire dal sistema come me con il tuo Personal
                Brand
                <br />
                ✅ Cambia il tuo ambiente circondandoti di Vincitori🥇
                <br />
                ✅ Impara le abitudini/mentalità per vincere in ogni tuo
                obiettivo
                <br />
                ✅ Template ALPHA PRJCT V2 incluso
                <br />
                <br />
                ⚜️ 1 ANNO INTERO con 2 videochiamate di gruppo settimanali
                <br />
                ⚜️ Template Notion Business Room
                <br />
                ⚜️ Tutte le videochiamate di gruppo precedenti registrate (+30
                ore)
                <br />
                ⚜️ Strategia iniziale videochiamata 1:1
                <br />
                🎁 Bonus regalo 1 anno di ALPHA PRJCT FASE 1 (Valore 1200€)
                <br />
                🎁 Bonus corso Creetor Protocol
                <br />
                🎁 Bonus corso come Affiliarti e scalare con l'azienda dei tuoi
                sogni
                <br />
                <br />
                💬 DM: “V2”
              </p>
            </div>
            <div style={{ textAlign: "center", marginTop: "40px" }}>
              <Link href="/business/access" className="cta-business">
                🚀 ACCEDI AL TEMPLATE DELLA BUSINESS ROOM
              </Link>
            </div>
          </main>
        </main>
      </div>
    </>
  );
}
