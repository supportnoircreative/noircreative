import { NextResponse } from "next/server";

/**
 * Maintenance switch. While true, every page request gets the holding page
 * below instead of the site. Set to false and push to bring the site back.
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
<title>Under maintenance | Noir Creative LLC</title>
<link rel="icon" href="/images/logo-mark-512.png">
<style>
  :root { --ink:#0a0a0b; --raised:#131315; --bone:#f4f4ef; --lime:#c6f24e; --ash:#8b8f96; --line:rgba(244,244,239,.1); }
  * { box-sizing:border-box; margin:0; }
  html, body { height:100%; }
  body {
    min-height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center;
    padding:48px 24px; background:var(--ink); color:var(--bone); text-align:center;
    background-image:radial-gradient(circle at 85% 0%, rgba(198,242,78,.10), transparent 45%),
                     radial-gradient(circle at 10% 100%, rgba(198,242,78,.05), transparent 40%);
    font-family:Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    -webkit-font-smoothing:antialiased;
  }
  .brand { font-weight:800; font-size:15px; letter-spacing:.32em; text-transform:uppercase; }
  .brand span { color:var(--lime); }
  .badge {
    display:inline-flex; align-items:center; gap:10px; margin-top:56px; padding:8px 16px;
    border:1px solid var(--line); border-radius:999px; background:var(--raised);
    font:600 11px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; letter-spacing:.16em;
    text-transform:uppercase; color:var(--ash);
  }
  .dot { width:7px; height:7px; border-radius:50%; background:var(--lime); animation:pulse 1.8s ease-in-out infinite; }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.3; } }
  h1 {
    margin-top:28px; max-width:16ch; font-size:clamp(38px, 6.4vw, 76px); line-height:1.02;
    letter-spacing:-.04em; font-weight:700;
  }
  h1 em { font-style:normal; color:var(--lime); }
  p { margin-top:24px; max-width:46ch; font-size:16.5px; line-height:1.65; color:#b9bcc1; }
  a.mail {
    display:inline-block; margin-top:40px; padding:15px 28px; border-radius:999px;
    background:var(--lime); color:var(--ink); font-weight:700; font-size:15px; text-decoration:none;
    transition:transform .2s ease;
  }
  a.mail:hover { transform:translateY(-2px); }
  footer { margin-top:72px; font-size:12.5px; color:var(--ash); }
  @media (prefers-reduced-motion: reduce) { .dot { animation:none; } a.mail { transition:none; } }
</style>
</head>
<body>
  <main>
    <div class="brand">Noir<span>.</span> Creative</div>
    <div class="badge"><span class="dot" aria-hidden="true"></span>Under maintenance</div>
    <h1>We&rsquo;re refining things <em>behind the scenes.</em></h1>
    <p>Our website is temporarily offline while we make some improvements. We&rsquo;ll be back shortly. In the meantime, we&rsquo;re still taking on projects.</p>
    <a class="mail" href="mailto:${EMAIL}">${EMAIL}</a>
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
    return NextResponse.json({ error: "Site under maintenance" }, { status: 503, headers });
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
