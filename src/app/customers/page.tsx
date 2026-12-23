import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";
import { customersMeta } from "@/data/content/crisp-customers";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispCustomersView } from "@/views/crisp/customers";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: customersMeta.title,
  description: customersMeta.description,
  url: customersMeta.path,
});

export default function Customers() {
  return (
    <>
      <PageJsonLd title="Customers" description={customersMeta.description} path={customersMeta.path} />
      <CrispCustomersView />
    </>
  );
}
