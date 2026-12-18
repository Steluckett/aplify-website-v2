import { ImageResponse } from "next/og";

import { crispHero } from "@/data/content/crisp";
import { SHARE, brandFonts, markDataUri } from "@/lib/brand";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = crispHero.sentence;

/** The card names the apply form (Stephen, 18 Dec 2026): the last of the
 *  hero's cycling phrases, not the first. */
const SHARE_PHRASE = crispHero.words[2];

/**
 * Share card: the image Slack, LinkedIn, WhatsApp and a Google result show
 * when the link is pasted. Never seen on the site itself.
 *
 * Built from the Home hero's own parts (`crispHero`): the headline as the
 * hero stacks it, with one of its cycling phrases ("the apply form") set in azure as the
 * hero sets it, then the standfirst. One source, so the card cannot drift
 * from the page. White ground and flat azure, as the site: no gradient.
 */
export default async function OpenGraphImage() {
  const [mark, fonts] = await Promise.all([markDataUri(false, "dark"), brandFonts()]);

  /* `crispHero` is unwidowed for the page; Satori draws those no-break
     spaces wide, and the card sets its own lines, so plain spaces here. */
  const plain = (text: string) => text.replace(/\u00a0/g, " ");

  const line = {
    fontFamily: "Inter Display",
    fontSize: 80,
    lineHeight: 1.08,
    letterSpacing: "-0.035em",
    color: SHARE.heading,
  } as const;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: SHARE.ground,
          padding: "64px 72px",
        }}
      >
        <img src={mark} width={132} height={44} alt="" />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={line}>{plain(crispHero.lead)}</div>
          <div style={line}>{plain(`${crispHero.stem} ${crispHero.prefix}`)}</div>
          <div style={{ ...line, color: SHARE.accent }}>{plain(`${SHARE_PHRASE}.`)}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Inter Text",
              fontSize: 24,
              lineHeight: 1.5,
              maxWidth: 940,
              color: SHARE.body,
            }}
          >
            <div>{plain(crispHero.standfirst)}</div>
            {/* Its own line, so "No" never ends the line above alone. */}
            <div style={{ color: SHARE.heading }}>{plain(crispHero.standfirstStrong)}</div>
          </div>
          <div style={{ height: 4, width: "100%", background: SHARE.accent }} />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
