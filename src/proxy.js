import { NextResponse } from "next/server";

/**
 * One codebase, two domains, split by hostname:
 *
 *  - Requests for the old Noir Creative domain (NOTICE_HOSTS) get the security
 *    notice below and nothing else, while NOTICE_ON is true.
 *  - Every other host (gridspaceagency.com, *.vercel.app previews, localhost)
 *    gets the Grid Space site untouched.
 *
 * Set NOTICE_ON to false to stop serving the notice on the old domain.
 *
 * Current notice: the business Facebook page and WhatsApp were compromised,
 * so visitors are told not to use them. The phone number is deliberately not
 * shown, as it is the compromised WhatsApp number.
 *
 * The page is sent with 503 + Retry-After, which tells search engines the
 * outage is temporary so they keep the existing index rather than dropping
 * the pages. Static files (_next, images, icons, robots.txt) still pass
 * through untouched.
 */
const NOTICE_ON = true;
const NOTICE_HOSTS = ["noircreativellc.com"]; // apex and any subdomain (www)

const RETRY_AFTER_SECONDS = 60 * 60 * 24; // ask crawlers to check back in a day
const EMAIL = "info@noircreativellc.com";

const PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Security notice | Noir Creative LLC</title>
<meta name="description" content="Noir Creative LLC's Facebook page and business WhatsApp have been hacked. Please do not contact us through them.">
<link rel="icon" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NDAgNDQwIiB3aWR0aD0iNDQwIiBoZWlnaHQ9IjQ0MCI+PHJlY3Qgd2lkdGg9IjQ0MCIgaGVpZ2h0PSI0NDAiIGZpbGw9IiMwQTBBMEIiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5Ni4xLDMwOS4yKSI+PHBhdGggZD0iTTE2LjUwIDAuMDBWLTE3NS4wMEg3OS4yNUwxMTQuMDAgLTIyLjUwSDExOC41MFYtMTc1LjAwSDE1MS4wMFYwLjAwSDg4LjI1TDUzLjUwIC0xNTIuNTBINDkuMDBWMC4wMFoiIGZpbGw9IiNGNEY0RUYiLz48L2c+PGNpcmNsZSBjeD0iMzEzLjU3IiBjeT0iMjc4LjkwIiByPSIzMC4zNSIgZmlsbD0iI0M2RjI0RSIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMxMy41NywyNzguOTApIHJvdGF0ZSgwKSIgZmlsbD0iIzBBMEEwQiIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBkPSJNIDAsMjIuOTcgQyAtNi43OSw2Ljc5IC0xNC4wOSwtNC4xOCAtMTUuOTIsLTExLjQ4IEMgLTE2LjgzLC0xNi40NCAtMTUuNjYsLTIwLjA5IC0xMS40OCwtMjAuMDkgTCAxMS40OCwtMjAuMDkgQyAxNS42NiwtMjAuMDkgMTYuODMsLTE2LjQ0IDE1LjkyLC0xMS40OCBDIDE0LjA5LC00LjE4IDYuNzksNi43OSAwLDIyLjk3IFogTSAtMy43MSwtOS43OSBhIDMuNzEsMy43MSAwIDEsMCA3LjQxLDAgYSAzLjcxLDMuNzEgMCAxLDAgLTcuNDEsMCBaIE0gLTEuNjQsLTkuNzkgTCAxLjY0LC05Ljc5IEwgMC4yOSwyMC44OCBMIC0wLjI5LDIwLjg4IFoiLz48L2c+PC9zdmc+">
<style>
  :root { --ink:#0a0a0b; --raised:#131315; --bone:#f4f4ef; --lime:#c6f24e; --ash:#8b8f96; --warn:#ff6b5b; --line:rgba(244,244,239,.1); }
  * { box-sizing:border-box; margin:0; }
  html, body { height:100%; }
  body {
    min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center;
    padding:48px 24px; background:var(--ink); color:var(--bone); text-align:center;
    background-image:radial-gradient(circle at 85% 0%, rgba(255,107,91,.10), transparent 45%),
                     radial-gradient(circle at 10% 100%, rgba(198,242,78,.05), transparent 40%);
    font-family:Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    -webkit-font-smoothing:antialiased;
  }
  main { max-width:680px; display:flex; flex-direction:column; align-items:center; }
  .brand { font-weight:800; font-size:15px; letter-spacing:.32em; text-transform:uppercase; }
  .brand span { color:var(--lime); }
  .badge {
    display:inline-flex; align-items:center; gap:10px; margin-top:48px; padding:8px 16px;
    border:1px solid rgba(255,107,91,.35); border-radius:999px; background:rgba(255,107,91,.08);
    font:600 11px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; letter-spacing:.16em;
    text-transform:uppercase; color:var(--warn);
  }
  .dot { width:7px; height:7px; border-radius:50%; background:var(--warn); animation:pulse 1.8s ease-in-out infinite; }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.3; } }
  h1 {
    margin-top:26px; font-size:clamp(34px, 5.6vw, 64px); line-height:1.05;
    letter-spacing:-.035em; font-weight:700;
  }
  h1 em { font-style:normal; color:var(--warn); }
  .lead { margin-top:22px; max-width:52ch; font-size:17px; line-height:1.65; color:#c9ccd0; }
  .card {
    margin-top:36px; width:100%; padding:26px 28px; text-align:left;
    border:1px solid var(--line); border-radius:20px; background:var(--raised);
  }
  .card h2 { font-size:13px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--ash); }
  .card ul { margin-top:16px; padding:0; list-style:none; display:flex; flex-direction:column; gap:12px; }
  .card li { display:flex; gap:12px; font-size:15.5px; line-height:1.55; color:#d6d8db; }
  .card li::before { content:"\\2715"; flex:none; color:var(--warn); font-weight:700; }
  .contact { margin-top:30px; font-size:15px; color:#b9bcc1; }
  a.mail {
    display:inline-block; margin-top:14px; padding:15px 28px; border-radius:999px;
    background:var(--lime); color:var(--ink); font-weight:700; font-size:15px; text-decoration:none;
    transition:transform .2s ease;
  }
  a.mail:hover { transform:translateY(-2px); }
  .sign { margin-top:40px; font-size:15px; color:#c9ccd0; }
  .sign strong { display:block; color:var(--bone); font-size:17px; }
  footer { margin-top:56px; font-size:12.5px; color:var(--ash); }
  @media (prefers-reduced-motion: reduce) { .dot { animation:none; } a.mail { transition:none; } }
</style>
</head>
<body>
  <main>
    <div class="brand">Noir<span>.</span> Creative</div>
    <div class="badge"><span class="dot" aria-hidden="true"></span>Security notice</div>
    <h1>Our Facebook page and business WhatsApp have been <em>hacked.</em></h1>
    <p class="lead">Please refrain from contacting Noir Creative LLC through our Facebook page or our business WhatsApp. Messages from these accounts are not from us.</p>

    <div class="card">
      <h2>Until further notice</h2>
      <ul>
        <li>Do not reply to messages from our Facebook page or business WhatsApp.</li>
        <li>Do not send payments, passwords, codes or account details through them.</li>
        <li>Do not click links sent from those accounts.</li>
      </ul>
    </div>

    <p class="contact">To reach us safely, email us directly:</p>
    <a class="mail" href="mailto:${EMAIL}">${EMAIL}</a>

    <p class="sign"><strong>Daniel</strong>Founder, Noir Creative LLC</p>
  </main>
  <footer>&copy; ${new Date().getFullYear()} Noir Creative LLC</footer>
</body>
</html>`;

function isNoticeHost(request) {
  const host = (request.headers.get("host") || "").toLowerCase().split(":")[0];
  return NOTICE_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
}

export function proxy(request) {
  if (!NOTICE_ON || !isNoticeHost(request)) return NextResponse.next();

  // On the old domain, files (images, robots.txt, sitemap.xml) are not served
  // either: they would expose the new brand and point crawlers at its URLs.
  if (/\.[a-zA-Z0-9]+$/.test(request.nextUrl.pathname)) {
    return new NextResponse("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  }

  const headers = {
    "Retry-After": String(RETRY_AFTER_SECONDS),
    "Cache-Control": "no-store",
  };

  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Site temporarily unavailable" }, { status: 503, headers });
  }

  return new NextResponse(PAGE, {
    status: 503,
    headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
  });
}

export const config = {
  // Everything except Next's build assets. Files are included so the old
  // domain can refuse them; on the new domain they pass straight through.
  matcher: ["/((?!_next/static|_next/image).*)"],
};
