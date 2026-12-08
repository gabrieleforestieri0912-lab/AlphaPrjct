import type { Metadata } from "next";
import Link from "next/link";
import { AdaptiveBanner, HiddenForBusiness } from "@/components/banners";

export const metadata: Metadata = { title: "Upgrade e Estensioni" };

export default function ItemUpgradePage() {
  return (
    <>
      <AdaptiveBanner />
      <section className="container-content">
        <div className="cards-grid">
          {/* Dall'area business viene proposto solo ALPHA PRJCT ELITE. */}
          <HiddenForBusiness>
            <Link href="/services/deluxe" className="course-card">
              <div className="course-card-header">
                <img src="/assets/deluxe.jpeg" alt="Alpha Prjct Deluxe" />
              </div>
              <div className="course-card-body">
                <div className="course-title">ALPHA PRJCT DELUXE</div>
              </div>
            </Link>{" "}
            <Link href="/services/business" className="course-card">
              <div className="course-card-header">
                <img
                  src="/assets/alpha-prjct-business.jpg"
                  alt="Corso Mentalità II"
                />
              </div>
              <div className="course-card-body">
                <div className="course-title">ALPHA PRJCT BUSINESS ROOM</div>
              </div>
            </Link>
          </HiddenForBusiness>{" "}
          <Link href="/services/elite" className="course-card">
            <div className="course-card-header">
              <img
                src="/assets/alpha-prjct-elite.jpeg"
                alt="Alpha Prjct Elite"
              />
            </div>
            <div className="course-card-body">
              <div className="course-title">ALPHA PRJCT ELITE</div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
