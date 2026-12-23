import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { guideBySlug, guides, guidesMeta } from "@/data/content/crisp-guides";
import { generateMetadata as buildMetadata } from "@/utils/seo/generate-page-metadata";
import { getArticleStructuredData } from "@/utils/seo/structured-data";
import { CrispGuideView } from "@/views/crisp/guides";

type Props = { params: Promise<{ slug: string }> };

/** Every guide is known at build time; an unknown address is a 404. */
export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return {};
  return buildMetadata({ title: `${guide.title} - Guides`, description: guide.description, url: `${guidesMeta.path}/${guide.slug}` });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();
  return (
    <>
      {/* The article, its place under Guides, and when it was last revised
          (not shown on the page). */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            getArticleStructuredData({
              title: guide.title,
              description: guide.description,
              path: `${guidesMeta.path}/${guide.slug}`,
              parent: { name: "Guides", path: guidesMeta.path },
              updated: guide.updated,
              image: guide.art.src,
            }),
          ),
        }}
      />
      <CrispGuideView guide={guide} />
    </>
  );
}
