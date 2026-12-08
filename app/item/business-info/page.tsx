import type { Metadata } from "next";
import Link from "next/link";
import { VideoBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Informazioni e corsi" };

export default function ItemBusinessInfoPage() {
  return (
    <>
      <VideoBanner />
      <section className="container-content">
        <div className="section-title">CORSI ALPHA PRJCT</div>
        <div className="courses-columns">
          <div className="courses-column">
            <h3>✅ Corsi Presenti</h3>
            <div className="courses-list">
              <div className="courses-list-item">
                <Link
                  href="/courses/mindset-course-i?source=business"
                  className="course-card"
                >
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
                <Link
                  href="/courses/mindset-course-ii?source=business"
                  className="course-card"
                >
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
              <div className="courses-list-item">
                <Link href="/courses/video-call-v1" className="course-card">
                  <div className="course-card-header">
                    <img src="/assets/alpha-prjct.jpg" alt="Video Call v1" />
                  </div>
                  <div className="course-card-body">
                    <div className="course-title">Video Call v1</div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div className="courses-column">
            <h3>🌀 Corsi Presenti PB</h3>
            <div className="courses-list">
              <div className="courses-list-item">
                <Link
                  href="/courses/personal-brand-course"
                  className="course-card"
                >
                  <div className="course-card-header">
                    <img
                      src="/assets/business-room.jpeg"
                      alt="Corso Personal Brand"
                    />
                  </div>
                  <div className="course-card-body">
                    <div className="course-title">Corso Personal Brand</div>
                  </div>
                </Link>
              </div>
              <div className="courses-list-item">
                <Link href="/courses/video-call-v2" className="course-card">
                  <div className="course-card-header">
                    <img src="/assets/business-room.jpeg" alt="Video Call V2" />
                  </div>
                  <div className="course-card-body">
                    <div className="course-title">Video Call V2</div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div className="courses-column">
            <h3>❌ Corsi Mancanti</h3>
            <div className="courses-list">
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
