import type { Metadata } from "next";
import { AdaptiveBanner } from "@/components/banners";

export const metadata: Metadata = { title: "Corso Mentalità II" };

export default function CoursesMindsetCourseIiPage() {
  return (
    <>
      <AdaptiveBanner layout="compact" />
      <section className="container-content">
        <div className="page-video">
          <iframe
            width="700"
            height="390"
            src="https://www.youtube.com/embed/videoseries?list=PLGVy88Ob5nIvlQ4665yoq-QVZx1XZV9dZ"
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
