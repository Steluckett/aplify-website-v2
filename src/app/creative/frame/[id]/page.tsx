import type { Metadata } from "next";

import { creativePage } from "@/data/content/crisp-creative";
import { CrispCreativeFrameView } from "@/views/crisp/creative";

export const metadata: Metadata = {
  title: creativePage.meta.title,
  robots: { index: false, follow: false },
};

export default async function CreativeFramePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ format?: string; slide?: string; play?: string }>;
}) {
  const [{ id }, { format, slide, play }] = await Promise.all([params, searchParams]);
  return <CrispCreativeFrameView id={id} format={format} slide={slide} play={play} />;
}
