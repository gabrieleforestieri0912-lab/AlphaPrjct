import type { Metadata } from "next";
import { AdaptiveBanner } from "@/components/banners";
import { MenuItem } from "@/components/MenuItem";

export const metadata: Metadata = { title: "Migliora il tuo corpo" };

export default function ItemBodyPage() {
  return (
    <>
      <AdaptiveBanner />
      <section className="container-content">
        <div className="text-content">
          <p>
            Questa è l'area legata al miglioramento del pilastro della salute
            essenziale per il miglioramento del pilastro dello spirito,
            d'altronde una mente forte ha bisogno di un tempio altrettanto forte
          </p>
        </div>
        <div className="page-video">
          <iframe
            width="800"
            height="450"
            src="https://www.youtube.com/embed/videoseries?list=PLj6-2xkiPI_B7D-OpuwQ3ZlHFKeMMatff"
            title="YouTube PlayList"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
        <div className="menu-list">
          <h2>Informazioni:</h2>
          <MenuItem href="/warrior-body/workout-nutricion" icon="circleInfo">
            Allenamento e Alimentazione
          </MenuItem>
          <MenuItem href="/warrior-body/integration" icon="plus">
            Integrazione
          </MenuItem>
          <MenuItem href="/warrior-body/from-fat-to-toned" icon="star">
            Da Grasso a Definito
          </MenuItem>
          <MenuItem href="/warrior-body/from-skinny-to-warrios" icon="star">
            Da Skinny Fat a Warriors
          </MenuItem>
          <MenuItem href="/warrior-body/from-slim-to-huge" icon="star">
            Da Magro a Grosso
          </MenuItem>
        </div>
      </section>
    </>
  );
}
