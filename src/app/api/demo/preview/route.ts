import { confirmation } from "@/lib/api/demo-email";

/**
 * The Book a demo confirmation email, shown in a browser. For a development
 * machine only: it sends nothing, and in production it does not exist.
 * `?name=` tries a first name ("?name=Sam"); leave it off for no name.
 */
export function GET(req: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const url = new URL(req.url);
  const name = url.searchParams.get("name") ?? "";
  return new Response(confirmation(name, url.origin).html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
