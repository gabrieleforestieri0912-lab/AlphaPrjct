import type { Metadata } from "next";
import { VideoBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Corso Mentalità I" };

export default function CoursesVideoCallV2Page() {
  return (
    <>
      <VideoBanner />
      <section className="container-content">
        <div className="page-video">
          <iframe
            width="700"
            height="390"
            src="https://www.youtube.com/embed/videoseries?list=PLGVy88Ob5nIvHeL7hoEdc_iMD33RB2Vpj"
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
