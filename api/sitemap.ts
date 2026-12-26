import type { VercelRequest, VercelResponse } from "@vercel/node";

const origin = "https://cryptobot.ltd";

// Only stable, public canonical URLs. Omit lastmod without a real edit date.
const paths = [
  "/", "/wallet", "/p2p", "/exchange", "/crypto-pay", "/buy-ton",
  "/buy-bitcoin-telegram", "/how-to-use", "/fees", "/security",
  "/guides/accept-crypto-payments", "/guides/buy-crypto-to-telegram-wallet",
  "/about", "/contact", "/privacy", "/terms", "/legal", "/cookie-policy",
];

export default function handler(_req: VercelRequest, res: VercelResponse) {
  const pages = paths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages}
</urlset>`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=60");
  res.status(200).send(xml);
}
