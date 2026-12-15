import {
  CalendarClock,
  FileCheck,
  FileText,
  Gauge,
  History,
  Link2,
  type LucideIcon,
  MailPlus,
  MapPin,
  SlidersHorizontal,
} from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import {
  talentChecks,
  talentClose,
  talentHero,
  talentJoin,
  talentRecords,
  talentSearch,
} from "@/data/content/crisp-talent";

import { DemoButton, GhostLink } from "../demo-button";
import {
  Band,
  CardIcon,
  CardLabel,
  Container,
  Eyebrow,
  FeatureList,
  Grid,
  Heading,
  Lead,
  SECTION_RULE,
} from "../primitives";
import { SearchScene } from "./search-scene";

/** The hero: the headline alone on two lines, as on Aplify Apply. */
export const TalentHero = () => (
  <section aria-labelledby="talent-hero" className="py-crisp-section">
    <Container>
      <Eyebrow>{talentHero.eyebrow}</Eyebrow>
      <Reveal variant="up">
        <h1
          id="talent-hero"
          className="text-crisp-display leading-crisp-display font-normal tracking-crisp-display text-crisp-ink"
        >
          <span className="block text-balance">{talentHero.lead}</span>
          <span className="block text-crisp-accent">{talentHero.accent}</span>
        </h1>
      </Reveal>
      <Reveal variant="up" delay={120}>
        <p className="mt-crisp-rhythm-lead max-w-crisp-measure-lead text-crisp-body leading-crisp-body text-crisp-muted">
          {talentHero.standfirst}
        </p>
      </Reveal>
      <Reveal variant="up" delay={200}>
        <div className="mt-9 flex flex-wrap gap-3">
          <DemoButton>{talentHero.primary}</DemoButton>
          <GhostLink href={talentHero.secondaryHref}>{talentHero.secondary}</GhostLink>
        </div>
      </Reveal>
    </Container>
  </section>
);

/** A plain card: label, title, one line. Shared by Joining and Profile checks. */
const Card = ({
  icon,
  label,
  title,
  body,
}: {
  icon: LucideIcon;
  label: string;
  title: string;
  body: string;
}) => (
  <article className="flex h-full min-h-56 flex-col rounded-crisp-card border border-crisp-rule bg-crisp-surface p-6 md:p-8">
    <CardIcon icon={icon} />
    <div className="mt-8">
      <CardLabel>{label}</CardLabel>
    </div>
    <h3 className="mt-3 text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">
      {title}
    </h3>
    <p className="mt-4 text-crisp-card leading-crisp-body text-crisp-muted">{body}</p>
  </article>
);

/** One per card, in the content's order. */
const JOIN_ICONS = [MailPlus, Link2, FileText, MapPin, CalendarClock, SlidersHorizontal];
const CHECK_ICONS = [Gauge, History, FileCheck];

/** "Joining": what a candidate meets, six cards on a 4/4/4 grid. */
export const TalentJoin = () => (
  <Band id="joining" tone="band" label={talentJoin.eyebrow}>
    <Container>
      <Eyebrow>{talentJoin.eyebrow}</Eyebrow>
      <Heading>{talentJoin.heading}</Heading>
      <Lead>{talentJoin.lead}</Lead>
      <Grid className="mt-crisp-rhythm-content gap-y-6">
        {talentJoin.cards.map((c, i) => (
          <Reveal
            key={c.title}
            variant="up"
            delay={(i % 3) * 70}
            className="col-span-12 sm:col-span-6 lg:col-span-4"
          >
            <Card icon={JOIN_ICONS[i]} {...c} />
          </Reveal>
        ))}
      </Grid>
    </Container>
  </Band>
);

/** "For recruiters": the search scene on seven columns, the list on four. */
export const TalentSearch = () => (
  <Band label={talentSearch.eyebrow}>
    <Container>
      <Eyebrow>{talentSearch.eyebrow}</Eyebrow>
      <Heading>{talentSearch.heading}</Heading>
      <Lead>{talentSearch.lead}</Lead>
      <Grid className="mt-crisp-rhythm-content items-start gap-y-12">
        <Reveal variant="rise" className="col-span-12 lg:col-span-7">
          <SearchScene />
        </Reveal>
        <Reveal variant="up" delay={80} className="col-span-12 lg:col-span-4 lg:col-start-9">
          <FeatureList items={talentSearch.items} />
        </Reveal>
      </Grid>
    </Container>
  </Band>
);

/**
 * "Profile checks": the AI part, said plainly. Three cards, then one line
 * naming the processor, because a buyer's IT lead will ask.
 */
export const TalentChecks = () => (
  <Band tone="band" label={talentChecks.eyebrow}>
    <Container>
      <Eyebrow>{talentChecks.eyebrow}</Eyebrow>
      <Heading>{talentChecks.heading}</Heading>
      <Lead>{talentChecks.lead}</Lead>
      <Grid className="mt-crisp-rhythm-content gap-y-6">
        {talentChecks.cards.map((c, i) => (
          <Reveal key={c.title} variant="up" delay={i * 70} className="col-span-12 md:col-span-4">
            <Card icon={CHECK_ICONS[i]} {...c} />
          </Reveal>
        ))}
      </Grid>
      <Reveal variant="fade">
        <p className="mt-8 text-crisp-small text-crisp-muted">{talentChecks.note}</p>
      </Reveal>
    </Container>
  </Band>
);

/** "Records and consent": the heading full width, so each sentence takes one
 *  line, and the list on seven columns under it. */
export const TalentRecords = () => (
  <Band label={talentRecords.eyebrow}>
    <Container>
      <Eyebrow>{talentRecords.eyebrow}</Eyebrow>
      <Heading>{talentRecords.heading}</Heading>
      <Grid className="mt-crisp-rhythm-content">
        <Reveal variant="up" delay={80} className="col-span-12 lg:col-span-7">
          <FeatureList items={talentRecords.items} />
        </Reveal>
      </Grid>
    </Container>
  </Band>
);

/** The close: the two-tone statement and one button. */
export const TalentClose = () => (
  <section aria-label="Book a demo" className={`py-crisp-section ${SECTION_RULE}`}>
    <Container>
      <Heading size="display" muted={talentClose.muted}>
        {talentClose.line}
      </Heading>
      <Reveal variant="up" delay={120}>
        <div className="mt-10">
          <DemoButton>{talentClose.cta}</DemoButton>
        </div>
      </Reveal>
    </Container>
  </section>
);
