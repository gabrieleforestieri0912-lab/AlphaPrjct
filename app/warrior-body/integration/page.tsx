import type { Metadata } from "next";
import Link from "next/link";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Integrazione" };

export default function WarriorBodyIntegrationPage() {
  return (
    <>
      <SiteBanner />
      <section className="container-content">
        <div className="page-title" style={{ maxWidth: "600px" }}>
          Integrazioni
        </div>
        <section className="wrapper-content">
          <div className="info-list">
            <h2>✅ Alimentazione</h2>
            <div className="menu-item">
              <Link href="/warrior-body/mass-gainer" className="menu-item-text">
                🍚 Mass gainer
              </Link>
            </div>
            <div className="menu-item">
              <Link href="/warrior-body/protein" className="menu-item-text">
                🥩 Proteine in polvere
              </Link>
            </div>
            <div className="menu-item">
              <Link href="/warrior-body/creatine" className="menu-item-text">
                ⚡ Creatina
              </Link>
            </div>
          </div>
          <div className="info-list">
            <h2>⭕ Allenamento</h2>
            <div className="menu-item">
              <Link href="/warrior-body/preworkout" className="menu-item-text">
                🔥 Preworkout
              </Link>
            </div>
            <div className="menu-item">
              <Link href="/warrior-body/citrulline" className="menu-item-text">
                🍉 Citrullina
              </Link>
            </div>
            <div className="menu-item">
              <Link href="/warrior-body/eaa" className="menu-item-text">
                🧨 EAA
              </Link>
            </div>
          </div>
          <div className="info-list">
            <h2>🥗 Salute</h2>
            <div className="menu-item">
              <Link href="/warrior-body/magnesium" className="menu-item-text">
                ⚙️ Magnesio
              </Link>
            </div>
            <div className="menu-item">
              <Link href="/warrior-body/omega-3" className="menu-item-text">
                🐟 Omega 3
              </Link>
            </div>
            <div className="menu-item">
              <Link href="/warrior-body/ashagandia" className="menu-item-text">
                🌿 Ashagandia
              </Link>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}
