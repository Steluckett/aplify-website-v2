import { demoEmail } from "@/data/content/crisp-demo-email";
import { companyLine } from "@/data/content/crisp-legal";
import { siteConfig } from "@/lib/site";

/**
 * The Book a demo confirmation, built from `crisp-demo-email.ts`. Used by
 * `app/api/demo/route.ts` to send it, and by `app/api/demo/preview` to look
 * at it on a development machine.
 *
 * An HTML email is its own dialect: tables for layout and inline styles,
 * because mail clients ignore most CSS. The colours are the brand's own
 * (`crisp.css`), written out because an email cannot read the site's tokens.
 */
const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * The first name, only when it is plainly a name: letters, with a hyphen or
 * an apostrophe, and short. Anything else and the email greets nobody by
 * name. This is the one thing in the confirmation that the sender typed, and
 * the address it goes to is theirs to choose, so it must not be able to
 * carry a message.
 */
const firstName = (name: string) => {
  const first = name.trim().split(/\s+/)[0] ?? "";
  return /^[\p{L}][\p{L}'’-]{0,29}$/u.test(first) ? first : null;
};

/** The confirmation, as plain text and as a simple HTML email. */
export const confirmation = (name: string, origin: string = siteConfig.url, token?: string) => {
  const first = firstName(name);
  const hello = first ? demoEmail.greeting.replace("{name}", first) : demoEmail.greetingPlain;
  /* The address its links and logo load from: the site's own, or the
     preview's, so the logo shows on a development machine too. */
  const site = origin;
  const { meanwhile, footer } = demoEmail;
  /* With a token the button goes through `/r/<token>`, which notes the click
     against the enquiry and sends them on to the same page. */
  const onward = token ? `${site}/r/${token}` : `${site}${meanwhile.path}`;

  const text = [
    hello,
    ...demoEmail.body,
    `${meanwhile.text}\n${onward}`,
    demoEmail.signoff.join("\n"),
    "--",
    footer.why,
    footer.use,
    footer.notYou,
    `${footer.privacy.label}: ${site}${footer.privacy.path}`,
    companyLine,
  ].join("\n\n");

  /* Built to arrive, not to impress (Stephen, 23 Dec 2026). The first
     version passed SPF, DKIM and DMARC and Microsoft still filed it as junk
     under "Promotions": a picture, a coloured button and hidden preview
     text are what marketing email is made of. So there is NO picture (the
     name is set in type), NO button (the link is a plain link) and nothing
     hidden. It should read like a note from a person. Think hard before
     putting any of those back.

     No background, no box and no text colour of our own (23 Dec 2026). In
     dark mode Outlook recolours what it is given and left the first version
     as a grey panel that stopped short of the window, with the logo on a
     white square. Now the mail client's own ground and text colour show
     through, so it is right in light and in dark. Only what must keep its
     colour is set: the blue, the mid-grey small print (readable on both)
     and the link. */
  const p = "margin:0 0 16px;font-size:16px;line-height:1.55";
  const small = "margin:0 0 10px;font-size:12px;line-height:1.5;color:#7c8696";
  const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"></head><body style="margin:0;padding:0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 20px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif">
<tr><td style="font-size:20px;font-weight:700;letter-spacing:-0.01em">Aplify</td></tr>
<tr><td style="padding:28px 0 8px">
<h1 style="margin:0 0 22px;font-size:26px;line-height:1.2;font-weight:500">${escapeHtml(demoEmail.heading)}<br><span style="color:#2e67ff">${escapeHtml(demoEmail.headingAccent).replace(/ /g, "&nbsp;")}</span></h1>
<p style="${p}">${escapeHtml(hello)}</p>
${demoEmail.body.map((line) => `<p style="${p}">${escapeHtml(line)}</p>`).join("\n")}
<p style="${p}">${escapeHtml(meanwhile.text)}</p>
<p style="${p}"><a href="${onward}" style="color:#2e67ff;font-weight:500">${escapeHtml(meanwhile.label)}</a></p>
<p style="${p}">${demoEmail.signoff.map((line, i) => (i === demoEmail.signoff.length - 1 ? `<em>${escapeHtml(line)}</em>` : escapeHtml(line))).join("<br>")}</p>
</td></tr>
<tr><td style="padding:22px 0 0;border-top:1px solid #7c8696">
<p style="${small}">${escapeHtml(footer.why)}</p>
<p style="${small}">${escapeHtml(footer.use)}</p>
<p style="${small}">${escapeHtml(footer.notYou)}</p>
<p style="${small}"><a href="${site}${footer.privacy.path}" style="color:#2e67ff">${escapeHtml(footer.privacy.label)}</a></p>
<p style="${small};margin:0">${escapeHtml(companyLine)}</p>
</td></tr>
</table>
</td></tr></table>
</body></html>`;

  return { text, html };
};

