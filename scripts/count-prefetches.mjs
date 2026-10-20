// Opens the home page through the proxy, stays idle, and counts `_rsc` requests.
import { chromium } from 'playwright';

const BASE = process.env.BASE ?? 'http://localhost:4000';
const SECONDS = Number(process.env.IDLE_SECONDS ?? 20);

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const page = await browser.newPage();
const counts = new Map();
page.on('request', (req) => {
  const url = new URL(req.url());
  if (url.origin === BASE && url.searchParams.has('_rsc')) {
    counts.set(url.pathname, (counts.get(url.pathname) ?? 0) + 1);
  }
});
await page.goto(`${BASE}/`, { waitUntil: 'load' });
await page.waitForTimeout(SECONDS * 1000);
await browser.close();

const total = [...counts.values()].reduce((a, b) => a + b, 0);
console.log(`_rsc requests in ${SECONDS}s idle: ${total}`);
for (const [path, n] of [...counts].sort((a, b) => b[1] - a[1])) {
  console.log(`${String(n).padStart(8)}  ${path}`);
}
