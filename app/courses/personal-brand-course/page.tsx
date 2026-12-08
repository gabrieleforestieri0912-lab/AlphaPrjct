import type { Metadata } from "next";
import { VideoBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Corso Mentalità I" };

export default function CoursesPersonalBrandCoursePage() {
  return (
    <>
      <VideoBanner />
      <section className="container-content">
        <div className="page-video">
          <iframe
            width="700"
            height="390"
            src="https://www.youtube.com/embed/videoseries?list=PLGVy88Ob5nIuC59M_ScD2WCBw2Nv3j-zh"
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
