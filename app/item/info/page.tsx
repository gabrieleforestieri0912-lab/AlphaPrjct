import type { Metadata } from "next";
import Link from "next/link";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Informazioni e corsi" };

export default function ItemInfoPage() {
  return (
    <>
      <SiteBanner />
      <section className="container-content">
        <div className="courses-columns">
          <div className="courses-column courses-column-left">
            <h3>✅ Corsi Presenti</h3>
            <div className="courses-list">
              <div className="courses-list-item">
                <Link href="/courses/mindset-course-i" className="course-card">
                  <div className="course-card-header">
                    <img
                      src="/assets/alpha-prjct.jpg"
                      alt="Corso Mentalità I"
                    />
                  </div>
                  <div className="course-card-body">
                    <div className="course-title">Corso Mentalità I</div>
                  </div>
                </Link>
              </div>
              <div className="courses-list-item">
                <Link href="/courses/mindset-course-ii" className="course-card">
                  <div className="course-card-header">
                    <img
                      src="/assets/alpha-prjct.jpg"
                      alt="Corso Mentalità II"
                    />
                  </div>
                  <div className="course-card-body">
                    <div className="course-title">Corso Mentalità II</div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div className="courses-column courses-column-right">
            <h3>❌ Corsi Mancanti</h3>
            <div className="courses-list">
              <div className="courses-list-item">
                <Link href="/services/deluxe" className="course-card">
                  <div className="course-card-header">
                    <img src="/assets/deluxe.jpeg" alt="Alpha Prjct Deluxe" />
                  </div>
                  <div className="course-card-body">
                    <div className="course-title">ALPHA PRJCT DELUXE</div>
                  </div>
                </Link>
              </div>
              <div className="courses-list-item">
                <Link href="/services/business" className="course-card">
                  <div className="course-card-header">
                    <img
                      src="/assets/alpha-prjct-business.jpg"
                      alt="ALPHA PRJCT BUSINESS ROOM"
                    />
                  </div>
                  <div className="course-card-body">
                    <div className="course-title">
                      ALPHA PRJCT BUSINESS ROOM
                    </div>
                  </div>
                </Link>
              </div>
              <div className="courses-list-item">
                <Link href="/services/elite" className="course-card">
                  <div className="course-card-header">
                    <img
                      src="/assets/alpha-prjct-elite.jpeg"
                      alt="ALPHA PRJCT ELITE"
                    />
                  </div>
                  <div className="course-card-body">
                    <div className="course-title">ALPHA PRJCT ELITE</div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
