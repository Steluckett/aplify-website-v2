import { NextResponse } from "next/server";

import { demoEmail } from "@/data/content/crisp-demo-email";
import { markClicked } from "@/lib/api/enquiries";

/**
 * The link in the Book a demo confirmation email. It notes that this
 * enquiry's link was followed (shown to the team on `/insights`), then sends
 * the reader on to the page the button promised. No cookie is set and
 * nothing about the visitor is kept: only that the link was used, and when.
 *
 * It always goes on to the same page, whatever the token, so the address
 * cannot be made to send anybody anywhere else.
 */
export async function GET(req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  await markClicked(token).catch(() => undefined);
  return NextResponse.redirect(new URL(demoEmail.meanwhile.path, req.url), 302);
}
