import { adFormatIds, adFormats, creatives, deckFormats, deckName, exportName, videoName } from "@/data/content/crisp-creative";
import { ApiError, handle } from "@/lib/api";
import { isSignedInToInsights, teamLockApplies } from "@/lib/api/insights-auth";

/**
 * Everything the creative library can export, for
 * `scripts/export-creative.mjs`:
 *
 *   shots  one PNG per static advert and shape. The script opens `path` in
 *          a window of `width` x `height` and saves it as `file`.
 *   decks  one per carousel and shape (square and 4:5). `cards` are shot
 *          the same way and saved as JPEGs, then zipped as `zip`; `print`
 *          is the page that becomes `pdf`, one card a page.
 *
 * Holds nothing that is not already on `/creative`.
 */
/** The shapes a moving advert is filmed in: a reel, and the two feed shapes. */
const VIDEO_FORMATS = ["story", "square", "portrait"] as const;

export const GET = handle(async () => {
  /* Team only wherever the site is deployed, like the pages it lists. */
  if (teamLockApplies() && !(await isSignedInToInsights())) {
    throw new ApiError(401, "unauthorized", "Sign in first.");
  }
  return {
  /* For `scripts/export-video.mjs`: one MP4 per static advert and video shape. */
  videos: creatives.flatMap((c) =>
    c.type === "static"
      ? VIDEO_FORMATS.map((format) => ({
          file: videoName(c.id, format),
          path: `/creative/frame/${c.id}?format=${format}&play=1`,
          width: adFormats[format].width,
          height: adFormats[format].height,
        }))
      : [],
  ),
  shots: creatives.flatMap((c) =>
    c.type === "static"
      ? adFormatIds.map((format) => ({
          file: exportName(c.id, format),
          path: `/creative/frame/${c.id}?format=${format}`,
          width: adFormats[format].width,
          height: adFormats[format].height,
        }))
      : [],
  ),
  decks: creatives.flatMap((c) =>
    c.type === "carousel"
      ? deckFormats.map((format) => ({
          pdf: deckName(c.id, format, "pdf"),
          zip: deckName(c.id, format, "zip"),
          print: `/creative/print/${c.id}?format=${format}`,
          width: adFormats[format].width,
          height: adFormats[format].height,
          cards: c.slides.map((_, i) => ({
            file: exportName(c.id, format, i, "jpg"),
            path: `/creative/frame/${c.id}?format=${format}&slide=${i + 1}`,
          })),
        }))
      : [],
  ),
  };
});
