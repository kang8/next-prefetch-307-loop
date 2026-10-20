# Endless segment prefetch when a redirected link's prefetch gets a 307

A `<Link>` to a path whose page calls `redirect()` is prefetched again and
again, forever, once the segment prefetch for that path is answered with an
HTTP 307. Vercel answers it that way in production; `next start` answers 200
with the redirect inside the RSC payload, so `scripts/proxy-307.mjs` stands in
for Vercel locally.

## Run

```sh
pnpm install
npx playwright install chromium   # only for the counting script
pnpm build && pnpm start          # terminal 1, next on :3000
pnpm proxy                        # terminal 2, 307 proxy on :4000
pnpm count                        # terminal 3, idle 20 s, count _rsc requests
```

Or open http://localhost:4000/ with DevTools → Network filtered by `_rsc`.

## Results (20 s idle on `/`)

| next | config | `_rsc` requests |
|---|---|---:|
| 16.3.8 | default | 10 |
| 16.3.1-canary.15 | default | 10 |
| 16.3.1-canary.16 | default | 23,035 |
| 16.4.2 | default | 23,912 |
| 16.4.2 | `experimental.optimisticRouting: false` | 10 |
| 16.5.0-canary.19 | default | 23,538 |
| 16.4.2, no proxy (plain `next start`) | default | 11 |
