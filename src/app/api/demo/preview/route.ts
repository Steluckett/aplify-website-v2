import { confirmation } from "@/lib/api/demo-email";

/**
 * The Book a demo confirmation email, shown in a browser. For a development
 * machine only: it sends nothing, and in production it does not exist.
 *
 * It opens as a small viewer with a Light and Dark switch, because the
 * email sets no ground or text colour of its own and takes them from the
 * mail app. The viewer stands in for the mail app: `?raw=1` is the email
 * itself with that app's ground and text colour put on its body.
 * `?name=` tries a first name ("?name=Sam"); leave it off for no name.
 *
 * A stand-in, not Outlook: it shows the layout in both modes, but a real
 * mail app can still recolour things in ways a browser does not.
 */
const MODES = {
  light: { ground: "#ffffff", ink: "#111111", label: "Light" },
  dark: { ground: "#1f1f1f", ink: "#f2f2f2", label: "Dark" },
} as const;

const page = (html: string) => new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });

export function GET(req: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const url = new URL(req.url);
  const name = url.searchParams.get("name") ?? "";
  const mode = url.searchParams.get("mode") === "dark" ? "dark" : "light";
  const look = MODES[mode];

  if (url.searchParams.has("raw")) {
    return page(
      confirmation(name, url.origin).html.replace(
        '<body style="margin:0;padding:0">',
        `<body style="margin:0;padding:0;background:${look.ground};color:${look.ink}">`,
      ),
    );
  }

  const link = (m: keyof typeof MODES) => {
    const to = new URLSearchParams({ mode: m, ...(name ? { name } : {}) });
    const on = m === mode;
    return `<a href="?${to}" aria-current="${on ? "true" : "false"}" style="padding:8px 16px;border-radius:999px;font-size:14px;font-weight:500;text-decoration:none;${on ? "background:#041324;color:#ffffff" : "color:#041324"}">${MODES[m].label}</a>`;
  };
  const raw = new URLSearchParams({ raw: "1", mode, ...(name ? { name } : {}) });

  return page(`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Confirmation email preview</title></head>
<body style="margin:0;background:#f3f5fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#041324">
<header style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 20px;border-bottom:1px solid #e3e7ef;background:#ffffff">
<p style="margin:0;font-size:14px"><strong style="font-weight:600">Confirmation email</strong> <span style="color:#5e6a7a">as a mail app would show it. Nothing is sent.</span></p>
<nav aria-label="Mode" style="display:flex;gap:4px;padding:4px;border:1px solid #e3e7ef;border-radius:999px">${link("light")}${link("dark")}</nav>
</header>
<iframe title="The confirmation email, ${look.label.toLowerCase()} mode" src="?${raw}" style="display:block;width:100%;height:calc(100vh - 62px);border:0;background:${look.ground}"></iframe>
</body></html>`);
}
