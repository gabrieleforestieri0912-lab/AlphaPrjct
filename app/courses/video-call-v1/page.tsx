import type { Metadata } from "next";
import { SiteBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Corso Mentalità I" };

export default function CoursesVideoCallV1Page() {
  return (
    <>
      <SiteBanner />
      <section className="container-content">
        <div className="page-video">
          <iframe
            width="700"
            height="390"
            src="https://www.youtube.com/embed/videoseries?list=PLGVy88Ob5nItdQELTLVRpE3O883Y_mM_e"
            title="YouTube PlayList"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      </section>
    </>
  );
}
