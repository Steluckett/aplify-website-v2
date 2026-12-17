import { Reveal } from "@/components/ui/reveal";

import { DemoButton } from "./demo-button";
import { Container, Heading, SECTION_RULE } from "./primitives";

/**
 * The close every inner page ends on: the two-tone statement, ink then
 * grey, at display size, and one button. (The other section patterns that
 * lived here were the templated first build of the inner pages, rejected on
 * 15 Dec 2026; the pages are now composed from `stage.tsx`.)
 */
export const CloseBand = ({ line, muted, cta }: { line: string; muted?: string; cta: string }) => (
  <section aria-label={cta} className={`py-crisp-section ${SECTION_RULE}`}>
    <Container>
      <Heading size="display" muted={muted}>
        {line}
      </Heading>
      <Reveal variant="up" delay={120}>
        <div className="mt-10">
          <DemoButton>{cta}</DemoButton>
        </div>
      </Reveal>
    </Container>
  </section>
);
