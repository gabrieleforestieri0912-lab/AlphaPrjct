import type { Metadata } from "next";
import Link from "next/link";
import { AdaptiveBanner } from "@/components/banners";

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
          <div className="menu-item">
            <div className="menu-item-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM288 224C288 206.3 302.3 192 320 192C337.7 192 352 206.3 352 224C352 241.7 337.7 256 320 256C302.3 256 288 241.7 288 224zM280 288L328 288C341.3 288 352 298.7 352 312L352 400L360 400C373.3 400 384 410.7 384 424C384 437.3 373.3 448 360 448L280 448C266.7 448 256 437.3 256 424C256 410.7 266.7 400 280 400L304 400L304 336L280 336C266.7 336 256 325.3 256 312C256 298.7 266.7 288 280 288z"></path>
              </svg>
            </div>
            <Link
              href="/warrior-body/workout-nutricion"
              className="menu-item-text"
            >
              Allenamento e Alimentazione
            </Link>
          </div>
          <div className="menu-item">
            <div className="menu-item-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"></path>
              </svg>
            </div>
            <Link href="/warrior-body/integration" className="menu-item-text">
              Integrazione
            </Link>
          </div>
          <div className="menu-item">
            <div className="menu-item-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"></path>
              </svg>
            </div>
            <Link
              href="/warrior-body/from-fat-to-toned"
              className="menu-item-text"
            >
              Da Grasso a Definito
            </Link>
          </div>
          <div className="menu-item">
            <div className="menu-item-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"></path>
              </svg>
            </div>
            <Link
              href="/warrior-body/from-skinny-to-warrios"
              className="menu-item-text"
            >
              Da Skinny Fat a Warriors
            </Link>
          </div>
          <div className="menu-item">
            <div className="menu-item-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"></path>
              </svg>
            </div>
            <Link
              href="/warrior-body/from-slim-to-huge"
              className="menu-item-text"
            >
              Da Magro a Grosso
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
