// pages/search.js
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const OFFER_MAP = {
  "go-car-quote-auto-insurance": {
    id: "go-car-quote-auto-insurance",
    label: "CAR QUOTE AUTO",
    desc: "Auto insurance quote "
  },
  "super-auto-budget": {
    id: "super-auto-budget",
    label: "Super Auto Budget",
    desc: "Auto budget "
  },
  "auto-quote-hub": {
    id: "auto-quote-hub",
    label: "Auto Quote Hub",
    desc: "Auto quote hub "
  }
};

export default function Search() {
  const router = useRouter();
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (router.isReady) {
      const t = router.query.tile;
      if (t && OFFER_MAP[t]) setSelected(OFFER_MAP[t]);

      // UTMs preservation
      const keep = [
        "utm_source","utm_medium","utm_campaign","utm_content","utm_term",
        "fbclid","gclid","msclkid","campaign_id","adset_id","ad_id",
        "src","aff_click_id","sub_aff_id"
      ];
      const params = new URLSearchParams(window.location.search);
      const utms = new URLSearchParams();
      keep.forEach(k => {
        const v = params.get(k);
        if (v) utms.set(k, v);
      });

      if ([...utms.keys()].length) {
        document.querySelectorAll("a.offer-card").forEach(a => {
          const u = new URL(a.href, window.location.href);
          for (const [k, v] of utms.entries()) {
            if (!u.searchParams.has(k)) u.searchParams.set(k, v);
          }
          a.href = u.toString();
        });
      }
    }
  }, [router.isReady, router.query]);

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>Offers • Auto Quotes</title>
        <style>{`
          body {margin:0; font-family:system-ui,Segoe UI,Arial,sans-serif; background:#111827; color:#e5e7eb;}
          .container {max-width:420px; margin:24px auto; padding:0 14px;}
          header {margin-bottom:20px;}
          header a {color:inherit; text-decoration:none;}
          header h1 {margin:10px 0 4px; font-size:20px;}
          header div {color:#9aa6bd; font-size:13px;}
          .offers {display:flex; flex-direction:column; gap:12px; margin-top:12px;}
          .offer-card {display:flex; justify-content:space-between; align-items:center; background:#1f2937; border-radius:12px; padding:12px 16px; text-decoration:none; color:#e5e7eb; transition:background 0.2s;}
          .offer-card:hover {background:#272f3d;}
          .offer-info {display:flex; align-items:center; gap:12px;}
          .offer-info div:first-child {width:44px; height:44px; border-radius:10px; background:linear-gradient(135deg,#06b6d4,#3b82f6); display:flex; align-items:center; justify-content:center; color:#07202a; font-weight:700;}
          .offer-info div:last-child div:first-child {font-weight:700;}
          .offer-info div:last-child div:last-child {color:#9aa6bd; font-size:13px;}
          .badge {background:#a3ff13; color:#0b0b0b; font-weight:700; font-size:12px; padding:4px 8px; border-radius:999px;}
          .small {color:#94a3b8; font-size:12px; margin-top:12px;}
        `}</style>
      </Head>

      <main className="container">
        <header>
          <a href="/" onClick={(e) => { e.preventDefault(); router.back(); }}>&larr; Back</a>
          <h1>Available Offers</h1>
          <div>Tap any offer to continue</div>
        </header>

        <section className="offers" aria-label="Offers list">
          {Object.values(OFFER_MAP).map(o => (
            <a
              key={o.id}
              className="offer-card"
              href={`/api/go?id=${encodeURIComponent(o.id)}`}
              rel="noreferrer"
            >
              <div className="offer-info">
                <div>{o.label.split(" ")[0].slice(0,1)}</div>
                <div>
                  <div>{o.label}</div>
                  <div>{o.desc}</div>
                </div>
              </div>
              <div className="badge">Open</div>
            </a>
          ))}
        </section>

        <p className="small">
          If you were sent here from the homepage, we selected the offer you tapped.
          If nothing happens after clicking, check adblockers or CSP settings.
        </p>
      </main>
    </>
  );
}
