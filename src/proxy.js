import { NextResponse } from "next/server";

/**
 * Site-wide notice switch. While true, every page request gets the notice
 * below instead of the site. Set to false and push to bring the site back.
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
const MAINTENANCE = true;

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
<link rel="icon" href="/images/logo-mark-512.png">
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

export function proxy(request) {
  if (!MAINTENANCE) return NextResponse.next();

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
  // Everything except Next's build assets and files with an extension
  // (images, icons, robots.txt, sitemap.xml).
  matcher: ["/((?!_next/static|_next/image|.*\\.[a-zA-Z0-9]+$).*)"],
};
