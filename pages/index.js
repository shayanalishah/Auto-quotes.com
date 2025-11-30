// pages/index.js
import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Related searches</title>
        <meta name="robots" content="noindex,nofollow" />
        <style>{`
          :root {--panel:#1f2937; --tile:#a3ff13; --text:#0b0b0b; --muted:#94a3b8;}
          body {margin:0; font-family:system-ui,Segoe UI,Arial,sans-serif; background:#111827; color:#e5e7eb;}
          .wrap {max-width:420px; margin:24px auto; padding:0 14px;}
          .card {background:var(--panel); border-radius:12px; padding:16px;}
          h1 {font-size:18px; margin:0 0 12px; color:#cbd5e1;}
          .tile {display:flex; align-items:center; justify-content:space-between; background:var(--tile);
            color:var(--text); text-decoration:none; padding:16px; border-radius:16px;
            margin:12px 0; font-weight:700; box-shadow:0 1px 0 rgba(0,0,0,.15) inset;}
          .tile span {max-width:85%;}
          .arrow {font-weight:900;}
          .note {color:#94a3b8; font-size:12px; margin-top:8px;}
          footer {margin-top:16px; text-align:center; font-size:12px; color:#94a3b8;}
        `}</style>
      </Head>

      <div className="wrap">
        <div className="card">
          <h1>Related searches</h1>

          <Link href="/search?cat=go-car-quote-auto-insurance" passHref legacyBehavior>
            <a className="tile">
              <span>GO CAR QUOTE AUTO INSURANCE</span>
              <span className="arrow">›</span>
            </a>
          </Link>

          <Link href="/search?cat=super-auto-budget" passHref legacyBehavior>
            <a className="tile">
              <span>Super Auto Budget</span>
              <span className="arrow">›</span>
            </a>
          </Link>

          <Link href="/search?cat=auto-quote-hub" passHref legacyBehavior>
            <a className="tile">
              <span>Auto Quote Hub</span>
              <span className="arrow">›</span>
            </a>
          </Link>

          <div className="note">Tap a topic to view results.</div>
        </div>

        <footer>© {new Date().getFullYear()} Your Brand</footer>
      </div>
    </>
  );
}
