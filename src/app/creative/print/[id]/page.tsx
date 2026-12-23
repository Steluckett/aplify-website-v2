import type { Metadata } from "next";

import { creativePage } from "@/data/content/crisp-creative";
import { CrispCreativePrintView } from "@/views/crisp/creative";
import { TeamOnly } from "@/views/crisp/insights";

export const metadata: Metadata = {
  title: creativePage.meta.title,
  robots: { index: false, follow: false },
};

export default async function CreativePrintPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ format?: string }>;
}) {
  const [{ id }, { format }] = await Promise.all([params, searchParams]);
  return (
    <TeamOnly heading={creativePage.gate}>
      <CrispCreativePrintView id={id} format={format} />
    </TeamOnly>
  );
}
