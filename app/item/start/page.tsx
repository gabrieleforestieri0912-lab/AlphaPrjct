import type { Metadata } from "next";
import Link from "next/link";
import { AdaptiveBanner, HiddenForBusiness } from "@/components/banners";

export const metadata: Metadata = { title: "Inizia da qui" };

export default function ItemStartPage() {
  return (
    <>
      <AdaptiveBanner />
      <section className="container-content">
        <div className="page-video">
          <iframe
            width="800"
            height="450"
            src="https://www.youtube.com/embed/PRUJGdhWS0Q"
            title="YouTube video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
        {/* Dall'area business restano solo banner e video. */}
        <HiddenForBusiness>
          <div className="text-content">
            <p>
              tutti noi vogliamo ottenere i risultati la vera domanda che devi
              farti è quanto tempo vuoi metterci !? All'interno di questo modulo
              privato ed esclusivo, troverai come io creo il mio personale piano
              d'azione che ogni settimana ogni mese mi porta a ottenere
              inevitabilmente risultati.
              <br />
              <br />
              Una volta una volta aver completato il video su come creare il tuo
              piano d'azione in 30 giorni qui trovi il Mindset che devi avere
              per massimizzare la tua crescita ⤵️
            </p>
          </div>
          <div className="link-course">
            <Link href="/courses/mindset-course-ii">Corso Mentalità II</Link>
          </div>
        </HiddenForBusiness>
      </section>
    </>
  );
}
