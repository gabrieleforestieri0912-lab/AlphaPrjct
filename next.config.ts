import type { NextConfig } from "next";

/**
 * Vecchi URL del sito statico (es. /Item/start.html) -> nuove route Next.js.
 * Così i link già condivisi continuano a funzionare.
 */
const legacyPages: { source: string; destination: string }[] = [
  { source: "/Homepage/access-business.html", destination: "/business/access" },
  { source: "/Homepage/access.html", destination: "/" },
  { source: "/Homepage/business-homepage.html", destination: "/business" },
  { source: "/Homepage/index.html", destination: "/home" },
  { source: "/Item/alpha-prjct-30.html", destination: "/item/alpha-prjct-30" },
  { source: "/Item/benefits.html", destination: "/item/benefits" },
  { source: "/Item/body.html", destination: "/item/body" },
  { source: "/Item/business-info.html", destination: "/item/business-info" },
  { source: "/Item/info.html", destination: "/item/info" },
  { source: "/Item/start.html", destination: "/item/start" },
  { source: "/Item/upgrade.html", destination: "/item/upgrade" },
  {
    source: "/Courses/mindset-course-I.html",
    destination: "/courses/mindset-course-i",
  },
  {
    source: "/Courses/mindset-course-II.html",
    destination: "/courses/mindset-course-ii",
  },
  {
    source: "/Courses/personal-brand-course.html",
    destination: "/courses/personal-brand-course",
  },
  {
    source: "/Courses/video_call_v1.html",
    destination: "/courses/video-call-v1",
  },
  {
    source: "/Courses/video_call_v2.html",
    destination: "/courses/video-call-v2",
  },
  { source: "/Services/business.html", destination: "/services/business" },
  { source: "/Services/deluxe.html", destination: "/services/deluxe" },
  { source: "/Services/elite.html", destination: "/services/elite" },
  {
    source: "/WarriorBody/ashagandia.html",
    destination: "/warrior-body/ashagandia",
  },
  {
    source: "/WarriorBody/citrulline.html",
    destination: "/warrior-body/citrulline",
  },
  {
    source: "/WarriorBody/creatine.html",
    destination: "/warrior-body/creatine",
  },
  { source: "/WarriorBody/eaa.html", destination: "/warrior-body/eaa" },
  { source: "/WarriorBody/font.html", destination: "/warrior-body/font" },
  {
    source: "/WarriorBody/from-fat-to-toned.html",
    destination: "/warrior-body/from-fat-to-toned",
  },
  {
    source: "/WarriorBody/from-skinny-to-warrios.html",
    destination: "/warrior-body/from-skinny-to-warrios",
  },
  {
    source: "/WarriorBody/from-slim-to-huge.html",
    destination: "/warrior-body/from-slim-to-huge",
  },
  {
    source: "/WarriorBody/important.html",
    destination: "/warrior-body/important",
  },
  {
    source: "/WarriorBody/integration.html",
    destination: "/warrior-body/integration",
  },
  { source: "/WarriorBody/macros.html", destination: "/warrior-body/macros" },
  {
    source: "/WarriorBody/magnesium.html",
    destination: "/warrior-body/magnesium",
  },
  {
    source: "/WarriorBody/mass-gainer.html",
    destination: "/warrior-body/mass-gainer",
  },
  {
    source: "/WarriorBody/mentality.html",
    destination: "/warrior-body/mentality",
  },
  { source: "/WarriorBody/myths.html", destination: "/warrior-body/myths" },
  {
    source: "/WarriorBody/old-school.html",
    destination: "/warrior-body/old-school",
  },
  { source: "/WarriorBody/omega-3.html", destination: "/warrior-body/omega-3" },
  { source: "/WarriorBody/p1.html", destination: "/warrior-body/p1" },
  { source: "/WarriorBody/p2.html", destination: "/warrior-body/p2" },
  { source: "/WarriorBody/p3.html", destination: "/warrior-body/p3" },
  { source: "/WarriorBody/p4.html", destination: "/warrior-body/p4" },
  { source: "/WarriorBody/p5.html", destination: "/warrior-body/p5" },
  {
    source: "/WarriorBody/preworkout.html",
    destination: "/warrior-body/preworkout",
  },
  { source: "/WarriorBody/protein.html", destination: "/warrior-body/protein" },
  {
    source: "/WarriorBody/schedule.html",
    destination: "/warrior-body/schedule",
  },
  { source: "/WarriorBody/step.html", destination: "/warrior-body/step" },
  {
    source: "/WarriorBody/types-work.html",
    destination: "/warrior-body/types-work",
  },
  {
    source: "/WarriorBody/workout-nutricion.html",
    destination: "/warrior-body/workout-nutricion",
  },
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...legacyPages.map((page) => ({ ...page, permanent: true })),
      {
        source: "/Asset/:file*",
        destination: "/assets/:file*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
