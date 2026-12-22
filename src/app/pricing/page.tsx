import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";
import { pricingMeta } from "@/data/content/crisp-pricing";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispPricingView } from "@/views/crisp/pricing";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: pricingMeta.title,
  description: pricingMeta.description,
  url: pricingMeta.path,
});

export default function PricingPage() {
  return (
    <>
      <PageJsonLd title="Pricing and getting started" description={pricingMeta.description} path={pricingMeta.path} />
      <CrispPricingView />
    </>
  );
}
