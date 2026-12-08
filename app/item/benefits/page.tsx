import type { Metadata } from "next";
import { Suspense } from "react";
import { AdaptiveBanner } from "@/components/banners";
import { BenefitsMenu } from "@/components/BenefitsMenu";

export const metadata: Metadata = { title: "Vantaggi esclusivi" };

export default function ItemBenefitsPage() {
  return (
    <>
      <AdaptiveBanner />
      <Suspense>
        <BenefitsMenu />
      </Suspense>
    </>
  );
}
