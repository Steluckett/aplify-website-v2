import type { Metadata } from "next";

import { PageJsonLd } from "@/components/seo/page-json-ld";

import { cookies } from "@/data/content/crisp-legal";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { CrispLegalView } from "@/views/crisp/legal";

/** Title, description and canonical come from the copy module. */
export const metadata: Metadata = buildMetadata({
  title: `${cookies.meta.title} - Aplify`,
  description: cookies.meta.description,
  url: cookies.path,
});

export default function CookiesPage() {
  return (
    <>
      <PageJsonLd title={cookies.meta.title} description={cookies.meta.description} path={cookies.path} />
      <CrispLegalView doc={cookies} />
    </>
  );
}
